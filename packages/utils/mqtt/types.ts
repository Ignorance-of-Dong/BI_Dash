// 时间段数据接口
export interface TimeSegment {
  status: 'normal' | 'error'  // 正常或故障
  startTime: string  // 开始时间 HH:mm
  endTime: string    // 结束时间 HH:mm
  width: string      // 宽度百分比
}

// 时间轴行数据接口
export interface TimelineRow {
  segments: TimeSegment[]  // 时间段列表
  hours: string[]          // 小时标记列表
}

// 统计卡片数据接口
export interface StatCard {
  value: number | string  // 数值
  label: string          // 标签
  unit?: string          // 单位（可选）
  icon?: string          // 图标（可选）
}

// 运行时间统计（保留兼容性）
export interface RunningTime {
  start: string
  end: string
  label: string
}

// 规律次数统计（保留兼容性）
export interface RegularCount {
  count: number
  unit: string
  label: string
}

// 设备监测数据
export interface DeviceMonitorData {
  runningTime: RunningTime
  regularCount: RegularCount
  statusDescription: string
  timelineTopRow: TimelineRow
  timelineBottomRow: TimelineRow
}
