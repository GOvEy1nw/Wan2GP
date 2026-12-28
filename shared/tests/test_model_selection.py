# Copyright (c) 2026 DeepBeepMeep - part of WanGP, WanGP Community License 2.0 (see LICENSE.txt)
import ast
import importlib.util
import sys
from unittest.mock import patch
from pathlib import Path
from types import SimpleNamespace
import unittest


ROOT = Path(__file__).resolve().parents[2]
MODEL_TYPES = ["t2v", "wan_finetune", "new_wan_finetune", "image", "new_image_finetune", "new_model"]


def parent_model(model_type):
    if model_type in MODEL_TYPES[:3]:
        return "t2v"
    if model_type in MODEL_TYPES[3:5]:
        return "image"
    return model_type


def model_family(model_type, for_ui=False):
    return {"t2v": "wan", "image": "flux", "new_model": "new"}[parent_model(model_type)]


def make_deps(hidden=()):
    return SimpleNamespace(
        displayed_model_types=list(MODEL_TYPES),
        server_config={"hidden_model_types": list(hidden), "model_output_filter": "all", "show_all_model_filter": True},
        get_parent_model_type=parent_model, get_model_family=model_family, get_model_def=lambda model_type: {},
        families_infos={"wan": (0, "Wan"), "wan2_2": (1, "Wan 2.2"), "flux": (2, "Flux"), "new": (3, "New")},
        get_model_name=lambda model_type: model_type.replace("_", " "),
        catalogue_builtin_ids=set(MODEL_TYPES), variant_family=None,
    )


class ModelSelectionTests(unittest.TestCase):
    def setUp(self):
        # Exercise the real selector without importing the app or querying checkpoint files.
        spec = importlib.util.spec_from_file_location("model_dropdowns", ROOT / "shared/model_dropdowns.py")
        self.helpers = importlib.util.module_from_spec(spec)
        gr = SimpleNamespace(Dropdown=lambda **kwargs: kwargs, update=lambda **kwargs: kwargs)
        with patch.dict(sys.modules, {"gradio": gr}):
            spec.loader.exec_module(self.helpers)
        self.helpers.get_model_download_status_maps = lambda *args: ({}, {})

    def test_catalogue_defers_consolidated_q4_to_hardware_preference(self):
        from shared import model_variants
        registry = {"model": {"URLs": ["model_w4a4.safetensors", "model_nvfp4.safetensors", "model_w4a8.safetensors"]}}
        variant = model_variants.build_index(registry, set(registry))["model"]
        self.assertEqual(variant.encodings, ("w4a4", "nvfp4", "w4a8"))
        for mode in ("memory", "quality"):
            self.assertIsNone(model_variants.inline_precision(variant, mode, "int8"))

    def test_old_folder_selection_is_expanded_once(self):
        deps = make_deps()
        family = lambda mid, for_ui=False: "wan2_2" if for_ui and mid == "wan_finetune" else model_family(mid)
        hidden = self.helpers.saved_hidden_ids({"transformer_types": ["1:wan"]}, MODEL_TYPES, set(MODEL_TYPES),
                                               parent_model, family, lambda mid: mid)
        deps.server_config["hidden_model_types"] = hidden
        self.assertEqual(self.helpers.get_dropdown_model_types(deps), MODEL_TYPES[:3])
        deps.displayed_model_types.append("future_finetune")
        self.assertEqual(self.helpers.get_dropdown_model_types(deps), MODEL_TYPES[:3] + ["future_finetune"])

    def test_saved_selection_and_empty_picker(self):
        self.assertEqual(self.helpers.get_dropdown_model_types(make_deps()), MODEL_TYPES)
        for current in (None, "t2v", "image"):
            self.assertEqual(self.helpers.select_visible_model(make_deps(MODEL_TYPES[:3]), {}, current), "image")
        empty = make_deps(MODEL_TYPES)
        self.assertFalse(self.helpers.select_visible_model(empty, {}, "image"))
        for dropdown in self.helpers.generate_dropdown_model_list(empty, "image"):
            self.assertEqual(dropdown["choices"], [])
            self.assertIsNone(dropdown["value"])

    def test_hidden_base_keeps_finetunes_in_selected_family_navigable(self):
        deps = make_deps(["t2v"])
        deps.get_model_family = lambda model_type, for_ui=False: (
            "wan2_2" if for_ui and model_type in MODEL_TYPES[1:3] else model_family(model_type)
        )
        state = {"model_type": "image", "last_model_per_type": {"t2v": "t2v"},
                 "last_model_per_family": {"wan2_2": "t2v"}}
        family_target = self.helpers.change_model_family(deps, state, "wan2_2", target_only=True)
        dropdowns = self.helpers.generate_dropdown_model_list(deps, family_target, state)
        self.assertEqual(dropdowns[0]["value"], "wan2_2")
        self.assertEqual(dropdowns[1]["value"], "t2v")
        self.assertEqual({value for _, value in dropdowns[2]["choices"]}, set(MODEL_TYPES[1:3]))

        tree = ast.parse((ROOT / "wgp.py").read_text(encoding="utf-8"))
        callback = next(node for node in tree.body if isinstance(node, ast.FunctionDef) and node.name == "change_model_base_types_target")
        namespace = dict(gr=SimpleNamespace(SelectData=SimpleNamespace), model_dropdowns=self.helpers,
                         _get_dropdown_deps=lambda: deps, _model_choice_target_value=lambda target: target)
        exec(compile(ast.Module(body=[callback], type_ignores=[]), "wgp.py", "exec"), namespace)
        # Exercise the real event binding too, so dropping the selected-family input regresses this test.
        binding = next(node for node in ast.walk(tree) if isinstance(node, ast.Call)
                       and isinstance(node.func, ast.Attribute) and node.func.attr == "select"
                       and isinstance(node.func.value, ast.Name) and node.func.value.id == "model_base_type_choice")
        namespace.update(state=state, model_family="wan2_2", model_choice_target=None,
                         model_base_type_choice=SimpleNamespace(select=lambda fn, inputs, **kwargs: fn(*inputs, SimpleNamespace(value="t2v"))))
        target = eval(compile(ast.Expression(body=binding), "wgp.py", "eval"), namespace)
        self.assertIn(target, MODEL_TYPES[1:3])
        base_updates = self.helpers.change_model_base_types(deps, state, "wan2_2", "t2v")
        self.assertEqual(base_updates[1]["value"], target)
        self.assertEqual({value for _, value in base_updates[1]["choices"]}, set(MODEL_TYPES[1:3]))

    def test_saved_selection_dispatches_real_model_switch(self):
        tree = ast.parse((ROOT / "plugins/configuration/plugin.py").read_text(encoding="utf-8"))
        callback = next(node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef) and node.name == "switch_to_visible_model")
        no_update = object()
        namespace = {"gr": SimpleNamespace(update=lambda: no_update), "self": SimpleNamespace(_model_choice_target_value=lambda model_type: f"target:{model_type}")}
        exec(compile(ast.Module(body=[callback], type_ignores=[]), "plugins/configuration/plugin.py", "exec"), namespace)
        switch = namespace["switch_to_visible_model"]
        self.assertEqual(switch({"model_type": "t2v"}, "image"), "target:image")
        self.assertIs(switch({"model_type": "t2v"}, "t2v"), no_update)
        self.assertIs(switch({"model_type": "t2v"}, None), no_update)

    def test_explicit_hidden_target_keeps_selector_state_and_form_consistent(self):
        tree = ast.parse((ROOT / "wgp.py").read_text(encoding="utf-8"))
        switch = next(node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef) and node.name == "switch_model_form")
        parse_target = next(node for node in tree.body if isinstance(node, ast.FunctionDef) and node.name == "_model_choice_target_model_type")
        for selection in (MODEL_TYPES[:3], MODEL_TYPES):
            with self.subTest(selection=selection):
                deps = make_deps(selection)
                state = {"model_type": "image"}

                def change_model(state, model_type, refresh_header=False):
                    state["model_type"] = model_type
                    return model_type, None

                namespace = dict(
                    prompt_vars=[], prompt_save_index=0, finetune_outputs=[],
                    validate_wizard_prompt=lambda *args: "prompt", save_inputs=lambda *args: None,
                    goto_model_type_fn=lambda state, target: (*self.helpers.generate_dropdown_model_list(deps, target.split("|")[0], state, temporary_model_type="t2v"), None),
                    change_model=change_model, fill_inputs=lambda state: [state["model_type"]],
                )
                exec(compile(ast.Module(body=[parse_target, switch], type_ignores=[]), "wgp.py", "exec"), namespace)
                updates = namespace["switch_model_form"](state, "t2v|123", False, {}, "prompt", "", state, "prompt")
                self.assertEqual(updates[2]["value"], "t2v")
                self.assertEqual(updates[2]["value"], state["model_type"])
                self.assertEqual(updates[-1], state["model_type"])


if __name__ == "__main__":
    unittest.main()
