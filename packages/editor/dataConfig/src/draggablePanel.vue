<!--
 * @Author: zhangzheng
 * @Date: 2025-11-28 15:08:34
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 11:34:41
 * @Description: 拖拽容器组件 - 接收 vuedraggable 拖拽过来的内容
-->
<template>
  <div class="draggable-panel">
    <!-- 拖拽容器 -->
    <draggable
      v-model="data.fields"
      :group="group"
      :sort="false"
      :move="handleDraggableMove"
      class="draggable-list"
      @change="handleChange"
    >
      <template #item="{ element, index }">
        <div class="draggable-item" :key="element.id || index">
          <slot name="item" :element="element" :index="index">
            <el-tag type="success" class="item-container">
              <div class="item-content">
                <!-- 项目名称 -->
                <span class="item-name">
                  {{ element.name || element.label || `Item ${index + 1}` }}
                </span>

                <!-- 操作区域 -->
                <div class="item-actions">
                  <!-- 排序/汇总下拉菜单 -->
                  <el-dropdown
                    trigger="click"
                    placement="bottom"
                    class="action-dropdown"
                  >
                    <span class="action-link">
                      {{ data.condition }}
                      <el-icon class="is-icon-right">
                        <arrow-down />
                      </el-icon>
                    </span>
                    <template #dropdown>
                      <el-cascader-panel
                        style="width: fit-content"
                        :options="cascaderOptions"
                        v-model="data.condition"
                      />
                    </template>
                  </el-dropdown>

                  <!-- 删除按钮 -->
                  <el-button
                    type="danger"
                    link
                    size="small"
                    @click="handleDelete(index)"
                    class="delete-btn"
                  >
                    <el-icon>
                      <delete />
                    </el-icon>
                  </el-button>
                </div>
              </div>
            </el-tag>
          </slot>
        </div>
      </template>
    </draggable>

    <!-- 空状态 -->
    <div v-if="isEmpty" class="empty-state">
      <div class="empty-content">
        <p class="empty-text">{{ t("bi.editor.fields.dragFieldHere") }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, reactive } from "vue";
import draggable from "vuedraggable";
import { ArrowDown, Delete, Picture } from "@element-plus/icons-vue";
import { useLocale } from "@factverse-bi/hooks";

const { t } = useLocale();

interface DraggableItem {
  id?: string | number;
  name?: string;
  label?: string;
  [key: string]: any;
}

interface Props {
  modelValue?: {
    fields: DraggableItem[];
    condition: any;
  };
  group: string;
  draggableOptions?: Record<string, any>;
  hasSortCondition: Boolean;
  hasAggregateCondition: Boolean;
}

interface DataType {
  fields: DraggableItem[];
  condition: any;
}

interface Emits {
  (e: "update:modelValue", value: DataType): void;
  (e: "change", value: DraggableItem[]): void;
  (e: "delete", index: number, item: DraggableItem): void;
}

const props = withDefaults(defineProps<Props>(), {
  group: "draggableTarget",
});

const emit = defineEmits<Emits>();

const isEmpty = computed(() => data.fields.length === 0);

const data: DataType = reactive({
  fields: [
    {
      id: 1,
      name: "2222",
    },
  ],
  condition: null,
});

const cascaderOptions = computed(() => {
  if (props.hasAggregateCondition) {
    return aggregateMenu;
  }
  if (props.hasSortCondition) {
    return sortMenu;
  }
  return [];
});

// 处理拖拽变化
const handleChange = (env) => {
  console.log(env);

  emit("update:modelValue", data);
  emit("change", data.fields);
};

// 处理删除
const handleDelete = (index: number) => {
  const deletedItem = data.fields[index];
  data.fields.splice(index, 1);
  emit("update:modelValue", data);
  emit("change", data.fields);
};
// 排序菜单
const sortMenu = computed(() => [
  {
    value: "sort",
    label: t("bi.editor.fields.sort"),
    children: [
      // 无排序
      {
        value: "none",
        label: t("bi.editor.fields.empty"),
      },
      // 升序
      {
        value: "asc",
        label: t("bi.editor.fields.ascending"),
      },
      // 降序
      {
        value: "desc",
        label: t("bi.editor.fields.descending"),
      },
    ],
  },
]);
const aggregateMenu = computed(() => [
  {
    value: "aggregate",
    label: t("bi.editor.fields.aggregateMethod"),
    children: [
      {
        value: "sum",
        label: t("bi.editor.fields.sum"),
      },
      // 平均值
      {
        value: "avg",
        label: t("bi.editor.fields.average"),
      },
      // 最大值
      {
        value: "max",
        label: t("bi.editor.fields.maxValue"),
      },
      // 最小值
      {
        value: "min",
        label: t("bi.editor.fields.minValue"),
      },
      {
        value: "none",
        label: t("bi.editor.fields.empty"),
      },
    ],
  },
]);
// 监听外部值变化
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal?.fields) {
      data.fields = newVal.fields;
    }
    if (newVal?.condition) {
      data.condition = newVal.condition;
    }
  },
  { deep: true }
);

const handleDraggableMove = (evt) => {
  console.log(evt);

  // ...
};
</script>

<style scoped>
.draggable-panel {
  width: 100%;
  position: relative;
}

/* 拖拽列表 */
.draggable-list {
  display: flex;
  flex-direction: column;
  padding: 8px;
  border: 1px dashed #e4e7eb;
  border-radius: 6px;
  background-color: #ffffff;
  min-height: 50px;
}

/* 拖拽项 */
.draggable-item {
  padding: 0;
  border: none;
  background-color: transparent;
  cursor: move;
}
:deep(.item-container) {
  width: 100%;
  .el-tag__content {
    display: inline-block;
    width: 100%;
  }
}
/* 项目内容 */
.item-content {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
}
.item-name {
  font-size: 13px;
  flex: 1;
}

/* 操作区域 */
.item-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.draggable-item:hover .item-actions {
  opacity: 1;
}

/* 删除按钮 */
.delete-btn {
  padding: 4px !important;
  font-size: 14px;
  transition: all 0.3s ease;
}

.delete-btn :deep(.el-icon) {
  font-size: 14px;
}

/* 空状态 */
.empty-state {
  min-height: 50px;
  width: 100%;
  border-radius: 6px;
  transition: all 0.3s ease;
  position: absolute;
  top: 0;
  padding-left: 8px;
  display: flex;
  align-items: center;
}

.empty-text {
  font-size: 13px;
  color: #909399;
}
</style>
