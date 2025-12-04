<!--
 * @Author: zhangzheng
 * @Date: 2025-11-19 11:54:06
 * @Description: 图片上传和预览组件（原生实现）
 * @LastEditTime: 2025-12-04 11:28:57
 * @LastEditors: zhangzheng
-->
<template>
  <div class="image-upload-container">
    <!-- 图片预览区域 -->
    <div v-if="imageUrl" class="image-preview">
      <img :src="imageUrl" alt="预览图片" class="preview-image" />
      <div class="image-actions">
        <button class="btn btn-primary" @click="handleReupload">
          重新上传
        </button>
        <button class="btn btn-danger" @click="handleRemove">删除</button>
      </div>
    </div>

    <!-- 上传区域 -->
    <div
      v-else
      class="upload-area"
      :class="{ 'is-disabled': disabled }"
      @click="handleClick"
    >
      <input
        ref="fileInputRef"
        type="file"
        :accept="accept"
        :disabled="disabled"
        @change="handleFileChange"
        style="display: none"
      />

      <div class="upload-content">
        <div class="upload-icon">
          <svg
            viewBox="0 0 1024 1024"
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
          >
            <path
              d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm192 472c0 4.4-3.6 8-8 8H544v152c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V544H328c-4.4 0-8-3.6-8-8v-48c0-4.4 3.6-8 8-8h152V328c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v152h152c4.4 0 8 3.6 8 8v48z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div class="upload-text">{{ t("bi.editor.fields.previewImage") }}</div>
        <div class="upload-tip">
          支持 {{ acceptText }} 格式，文件大小不超过 {{ maxSizeMB }}MB
          <span v-if="!uploadAction">（本地预览模式）</span>
        </div>
        <div v-if="uploading" class="upload-progress">
          <div class="progress-bar">
            <div
              class="progress-bar-inner"
              :style="{ width: progress + '%' }"
            ></div>
          </div>
          <div class="progress-text">上传中... {{ progress }}%</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted, nextTick } from "vue";

import { ElMessage } from "element-plus";
import { useLocale } from "@factverse-bi/hooks";

const { t } = useLocale();

interface Props {
  uploadAction?: string;
  modelValue?: string;
  accept?: string;
  maxSize?: number;
  disabled?: boolean;
  localMode?: "base64" | "blob";
}

interface Emits {
  (e: "update:modelValue", value: string): void;
  (e: "change", value: string): void;
  (e: "remove"): void;
}

const props = withDefaults(defineProps<Props>(), {
  uploadAction: "",
  modelValue: "",
  accept: "image/jpeg,image/png,image/gif,image/webp",
  maxSize: 5,
  disabled: false,
  localMode: "base64",
});

const emit = defineEmits<Emits>();

const imageUrl = ref(props.modelValue);
const fileInputRef = ref<HTMLInputElement>();
const uploading = ref(false);
const progress = ref(0);

const maxSizeMB = computed(() => props.maxSize);
const acceptText = computed(() => {
  const types = props.accept.split(",").map((type) => {
    const ext = type.split("/")[1];
    return ext?.toUpperCase() || "";
  });
  return types.join("、");
});

const handleClick = () => {
  if (props.disabled) return;
  fileInputRef.value?.click();
};

// 文件选择变化
const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  if (file) {
    processFile(file);
  }
  // 清空 input，允许选择同一个文件
  target.value = "";
};

// 文件校验
const validateFile = (file: File): boolean => {
  // 校验文件类型
  const acceptTypes = props.accept.split(",");
  const fileType = file.type;
  if (!acceptTypes.includes(fileType)) {
    showMessage(`请上传 ${acceptText.value} 格式的图片！`, "error");
    return false;
  }

  // 校验文件大小
  const maxSize = props.maxSize * 1024 * 1024; // 转换为字节
  if (file.size > maxSize) {
    showMessage(
      `${t("bi.editor.fields.image")}大小不能超过 ${props.maxSize}MB！`,
      "error"
    );
    return false;
  }

  return true;
};

// 处理文件
const processFile = (file: File) => {
  if (!validateFile(file)) {
    return;
  }

  // 判断是否有上传地址
  if (props.uploadAction) {
    // 上传到服务器
    uploadToServer(file);
  } else {
    // 本地预览模式
    handleLocalPreview(file);
  }
};

// 本地预览
const handleLocalPreview = async (file: File) => {
  if (props.localMode === "blob") {
    // 使用 Blob URL
    const blobUrl = URL.createObjectURL(file);
    imageUrl.value = blobUrl;
    await nextTick();
    emit("update:modelValue", blobUrl);
    emit("change", blobUrl);
    showMessage(t("bi.editor.fields.imageLoadSuccess"), "success");
  } else {
    // 使用 Base64
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64Url = e.target?.result as string;
      imageUrl.value = base64Url;
      await nextTick();
      emit("update:modelValue", base64Url);
      emit("change", base64Url);
      showMessage(t("bi.editor.fields.imageLoadSuccess"), "success");
    };
    reader.onerror = () => {
      showMessage(t("bi.editor.fields.imageReadFailed"), "error");
    };
    reader.readAsDataURL(file);
  }
};

// 上传到服务器
const uploadToServer = (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  uploading.value = true;
  progress.value = 0;

  // 创建 XMLHttpRequest
  const xhr = new XMLHttpRequest();

  // 监听上传进度
  xhr.upload.addEventListener("progress", (e) => {
    if (e.lengthComputable) {
      progress.value = Math.round((e.loaded / e.total) * 100);
    }
  });

  // 监听上传完成
  xhr.addEventListener("load", () => {
    uploading.value = false;
    if (xhr.status === 200) {
      try {
        const response = JSON.parse(xhr.responseText);
        const url = response.data?.url || response.url;
        if (url) {
          imageUrl.value = url;
          emit("update:modelValue", url);
          emit("change", url);
          showMessage(t("bi.editor.fields.uploadSuccess"), "success");
        } else {
          showMessage(t("bi.editor.fields.uploadFailedNoAddress"), "error");
        }
      } catch (error) {
        showMessage(t("bi.editor.fields.uploadFailedParseError"), "error");
      }
    } else {
      showMessage(`上传失败：${xhr.statusText}`, "error");
    }
  });

  // 监听上传错误
  xhr.addEventListener("error", () => {
    uploading.value = false;
    showMessage(t("bi.editor.fields.uploadFailedNetworkError"), "error");
  });

  // 发送请求
  xhr.open("POST", props.uploadAction);
  xhr.send(formData);
};

// 重新上传
const handleReupload = () => {
  imageUrl.value = "";
  fileInputRef.value?.click();
};

// 删除图片
const handleRemove = () => {
  try {
    // 如果是 blob URL，需要释放内存
    if (imageUrl.value && imageUrl.value.startsWith("blob:")) {
      URL.revokeObjectURL(imageUrl.value);
    }
    imageUrl.value = "";
    emit("update:modelValue", "");
    emit("remove");
    showMessage(t("bi.editor.fields.imageDeleted"), "success");
  } catch (error) {
    emit("update:modelValue", "");
    console.log(error);
  }
};

// 简单的消息提示函数
const showMessage = (
  message: string,
  type: "success" | "error" | "warning"
) => {
  ElMessage({ message, type });
};

// 监听外部值变化
watch(
  () => props.modelValue,
  (newVal) => {
    imageUrl.value = newVal;
  }
);

// 组件卸载时清理 blob URL
onUnmounted(() => {
  if (imageUrl.value && imageUrl.value.startsWith("blob:")) {
    URL.revokeObjectURL(imageUrl.value);
  }
});
</script>

<style scoped>
.image-upload-container {
  width: 100%;
  max-width: 400px;
}

/* 图片预览区域 */
.image-preview {
  position: relative;
  width: 100%;
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  overflow: hidden;
  background-color: #f5f7fa;

  .preview-image {
    width: 100%;
    height: auto;
    display: block;
  }

  .image-actions {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    gap: 10px;
    padding: 10px;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0));
    opacity: 0;
    transition: opacity 0.3s;
  }

  &:hover .image-actions {
    opacity: 1;
  }
}

/* 按钮样式 */
.btn {
  padding: 6px 15px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;

  &.btn-primary {
    background-color: #409eff;
    color: white;

    &:hover {
      background-color: #66b1ff;
    }
  }

  &.btn-danger {
    background-color: #f56c6c;
    color: white;

    &:hover {
      background-color: #f78989;
    }
  }
}

/* 上传区域 */
.upload-area {
  width: 100%;
  min-height: 200px;
  border: 2px dashed #dcdfe6;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  background-color: #fafafa;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover:not(.is-disabled) {
    border-color: #409eff;
    background-color: #f0f9ff;
  }

  &.is-disabled {
    cursor: not-allowed;
    opacity: 0.6;
    background-color: #f5f7fa;
  }
}

.upload-content {
  text-align: center;
  padding: 20px;
}

.upload-icon {
  color: #8c939d;
  margin-bottom: 16px;
  transition: color 0.3s;

  svg {
    width: 48px;
    height: 48px;
  }

  .upload-area:hover:not(.is-disabled) & {
    color: #409eff;
  }
}

.upload-text {
  font-size: 14px;
  color: #606266;
  margin-bottom: 8px;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.5;

  span {
    color: #409eff;
  }
}

/* 上传进度 */
.upload-progress {
  margin-top: 16px;
  width: 100%;
  max-width: 300px;
  margin-left: auto;
  margin-right: auto;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background-color: #ebeef5;
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 8px;
}

.progress-bar-inner {
  height: 100%;
  background-color: #409eff;
  transition: width 0.3s;
  border-radius: 3px;
}

.progress-text {
  font-size: 12px;
  color: #606266;
}
</style>
