<!--
 * @Author: zhangzheng
 * @Date: 2025-11-24 15:50:20
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 11:22:29
 * @Description: 组件库 - 使用Popover展示，左侧分组，右侧分类和组件
-->
<template>
  <el-popover
    placement="bottom-start"
    :width="600"
    trigger="hover"
    :popper-class="ns.b('popover')"
  >
    <template #reference>
      <slot />
    </template>

    <div :class="ns.b()">
      <!-- 左侧分组列表 -->
      <div :class="ns.e('groups')">
        <div
          v-for="(group, index) in componentsData"
          :key="index"
          :class="[
            ns.e('group-item'),
            { [ns.is('active')]: activeGroupIndex === index },
          ]"
          @click="activeGroupIndex = index"
        >
          {{ group.groupName }}
        </div>
      </div>

      <!-- 右侧分类和组件列表 -->
      <div :class="ns.e('content')">
        <div
          v-for="(category, catIndex) in currentGroupCategories"
          :key="catIndex"
          :class="ns.e('category')"
        >
          <!-- 分类标题 -->
          <div :class="ns.e('category-title')">{{ category.categroyName }}</div>

          <!-- 组件列表 -->
          <div
            :class="ns.e('components-grid')"
            @dragstart="handleDragStart"
            @dragend="handleDragEnd"
          >
            <div
              v-for="(component, compIndex) in category.components"
              :key="compIndex"
              draggable="true"
              :data-id="component.component"
              :class="ns.e('component-item')"
              @click="handleComponentClick(component)"
            >
              <div :class="ns.e('component-icon')">
                <el-icon>
                  <component :is="component.icon || 'Grid'" />
                </el-icon>
              </div>
              <div :class="ns.e('component-name')">
                {{ component.component }}
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <el-empty
          v-if="!currentGroupCategories || currentGroupCategories.length === 0"
          :description="t('bi.editor.tips.noComponent')"
          :image-size="80"
        />
      </div>
    </div>
  </el-popover>
</template>

<script setup lang="ts">
import { ref, computed, Plugin } from "vue";
import * as biComponents from "@factverse-bi/components";
import { Grid } from "@element-plus/icons-vue";
import { useNamespace, useLocale } from "@factverse-bi/hooks";
import { useEditorDataStore } from "@factverse-bi/store/editor";
import "../style";
const { t } = useLocale();

const ns = useNamespace("editor-components-library");

const editorDataStore = useEditorDataStore();

const biComponentsArray = Object.values(biComponents);

const componentsAboutCategory: any = [];

biComponentsArray.forEach((item: any) => {
  if (item.category) {
    const category = componentsAboutCategory.find(
      (componentsAboutCategoryItem) =>
        componentsAboutCategoryItem === item.category
    );
    if (category) {
      category.components.push(item.componentsInfo);
    } else {
      componentsAboutCategory.push({
        category: item.category,
        components: [item.componentsInfo],
      });
    }
  }
});

// 当前选中的分组索引
const activeGroupIndex = ref(0);

const handleDragStart = (e: DragEvent) => {
  const target = e.target as HTMLElement;
  const dataId = target?.getAttribute("data-id");
  if (e.dataTransfer && dataId) {
    e.dataTransfer.setData("id", dataId);
  }
  editorDataStore.setDragStatus("dragIn");
};
const handleDragEnd = () => {
  editorDataStore.setDragStatus("dragOut");
};
console.log(componentsAboutCategory, "componentsAboutCategory");

// 组件数据
const componentsData = ref([
  {
    groupName: "自定义组件",
    categories: [...componentsAboutCategory],
  },
  {
    groupName: "业务组件",
    categories: [
      {
        categroyName: "基础",
        components: [
          {
            name: "文本",
            icon: "icon-text",
          },
          {
            name: "图片",
            icon: "icon-image",
          },
        ],
      },
      {
        categroyName: "图表",
        components: [
          {
            name: "折线图",
            icon: "icon-lineCharts",
          },
          {
            name: "数据表格",
            icon: "icon-table",
          },
        ],
      },
    ],
  },
]);

// 当前选中分组的分类列表
const currentGroupCategories = computed(() => {
  return componentsData.value[activeGroupIndex.value]?.categories || [];
});

// 处理组件点击事件
const handleComponentClick = (component: any) => {
  console.log(t("bi.editor.fields.selectedComponent"), component);
  // 这里可以触发添加组件到画布的逻辑
};
</script>
