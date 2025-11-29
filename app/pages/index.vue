<template>
  <div class="w-screen h-screen overflow-hidden flex flex-col">
    <pre class="color-red font-bold">
      问题复现步骤如下：
      1. 右键选择竖直切分
      2. 选中左右任意一个面板，右键关闭（异常1：发现面板并未关闭，此时把鼠标移动到分割线上左右拖动下并松开，面板才会关闭）
      3. 面板关闭后，鼠标一直呈现拖动状态，此时查看dom元素发现（异常2：还有一个el-splitter__mask未被重新渲染导致页面异常）
      
      注意： 横线下方是操作区域
    </pre>
    <Window
      class="flex-1 border-1 border-solid border-black"
      v-model="splitter.root"
      :splitter="splitter"
    />
  </div>
</template>

<script setup lang="ts">
import { type WindowOption, WindowSplitter } from "~/types/window";
const splitter = new WindowSplitter({
  id: "root",
  children: [],
  type: "splitter",
  label: "",
});
</script>

<style scoped></style>
