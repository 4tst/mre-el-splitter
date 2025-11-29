<template>
  <component
    :is="getComponent(modelValue.type)"
    :layout="modelValue.layout"
    :type="modelValue.type"
    v-bind="modelValue.attrs"
    @contextmenu.stop="onContextMenu($event, modelValue.id!)"
    :title="modelValue.label || modelValue.id"
    :key="modelValue.id + version"
  >
    <template v-if="modelValue.value">
      <!-- <keep-alive> -->
      <component :is="modelValue.value"></component>
      <!-- </keep-alive> -->
    </template>
    <template v-else>
      <template v-for="(child, i) in modelValue.children">
        <Window
          v-model:model-value="modelValue.children[i]!"
          v-model:splitter="splitter"
        ></Window>
      </template>
    </template>
  </component>
</template>

<script setup lang="ts">
import type { WindowOption, SplitterType } from "~/types/window";
import { WindowSplitter } from "~/types/window";
import MaterialSymbolsLightHorizontalRule from "~icons/material-symbols-light/horizontal-rule";
import PhLineVertical from "~icons/ph/line-vertical";
import LetsIconsCloseRingLight from "~icons/lets-icons/close-ring-light";
import { ElSplitter, ElSplitterPanel } from "element-plus";
import { v7 as uuidv7 } from "uuid";
import { ContextMenu } from "~/hooks/contextmenu";
import { type MenuItem } from "@imengyu/vue3-context-menu";
import { h, type PropType, ref } from "vue";

defineOptions({
  name: "Window",
});

const props = defineProps({
  persist: {
    type: Boolean,
    default: false,
  },
  splitter: {
    type: Object as PropType<WindowSplitter>,
    required: true,
  },
});

const version = ref<number>(Date.now());
const increaseVersion = () => {
  version.value += 1;
};

const splitter = props.splitter;

const modelValue = defineModel<WindowOption<any>>({
  required: true,
});

const getContextMenuItems = (w: WindowOption<any>): MenuItem[] => {
  const items: MenuItem[] = [
    {
      icon: () => h(MaterialSymbolsLightHorizontalRule),
      label: "水平切分",
      onClick: (e?: MouseEvent | KeyboardEvent) => {
        splitter.splitWindow("vertical");
        console.debug(modelValue.value, splitter);
        increaseVersion();
      },
    },
    {
      icon: () => h(PhLineVertical),
      label: "竖直切分",
      onClick: (e?: MouseEvent | KeyboardEvent) => {
        splitter.splitWindow("horizontal");
        console.debug(modelValue.value, splitter);
        increaseVersion();
      },
    },
    {
      icon: () => h(LetsIconsCloseRingLight),
      label: "关闭",
      onClick: (e?: MouseEvent | KeyboardEvent) => {
        splitter.closeWindow();
        console.debug(modelValue.value, splitter);
        increaseVersion();
      },
    },
  ];
  return items;
};
const onContextMenu = (e: MouseEvent, id: string) => {
  splitter.focusWindow(id);
  e.preventDefault();
  ContextMenu.showContextMenu({
    theme: "mac dark",
    items: getContextMenuItems(splitter.getWindowById(id)!),
    x: e.clientX,
    y: e.clientY,
  });
};

const getComponent = (type: SplitterType | undefined) => {
  switch (type) {
    case "splitter":
      return h(ElSplitter);
    case "splitter-panel":
      return h(ElSplitterPanel, { collapsible: true });
    default:
      return h("div");
  }
};
</script>

<style scoped></style>
