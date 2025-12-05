import chalk from 'chalk'

export interface ProgressOptions {
  total: number
  label?: string
}

export class ProgressBar {
  private current = 0
  private total: number
  private label: string
  private startTime = Date.now()
  private barLength = 30

  constructor(options: ProgressOptions) {
    this.total = options.total
    this.label = options.label || 'Progress'
  }

  update(current?: number) {
    if (current !== undefined) {
      this.current = current
    } else {
      this.current++
    }

    this.render()
  }

  increment() {
    this.current++
    this.render()
  }

  finish() {
    this.current = this.total
    this.render()
    console.log() // 新行
  }

  private render() {
    const percentage = Math.min(this.current / this.total, 1)
    const filled = Math.round(this.barLength * percentage)
    const empty = this.barLength - filled

    const bar = '█'.repeat(filled) + '░'.repeat(empty)
    const percent = (percentage * 100).toFixed(1)
    const elapsed = ((Date.now() - this.startTime) / 1000).toFixed(1)

    const eta = this.current > 0 
      ? ((this.total - this.current) * (Date.now() - this.startTime) / this.current / 1000).toFixed(1)
      : '?'

    const message = `${chalk.cyan(this.label)} [${bar}] ${percent}% (${this.current}/${this.total}) ${elapsed}s ETA: ${eta}s`

    // 使用 \r 覆盖当前行
    process.stdout.write(`\r${message}`)
  }
}

export class TaskProgress {
  private tasks: Map<string, { current: number; total: number }> = new Map()
  private startTime = Date.now()

  addTask(name: string, total: number) {
    this.tasks.set(name, { current: 0, total })
  }

  updateTask(name: string, current: number) {
    const task = this.tasks.get(name)
    if (task) {
      task.current = current
    }
  }

  incrementTask(name: string) {
    const task = this.tasks.get(name)
    if (task) {
      task.current++
    }
  }

  completeTask(name: string) {
    const task = this.tasks.get(name)
    if (task) {
      task.current = task.total
    }
  }

  getProgress() {
    let totalCurrent = 0
    let totalCount = 0

    for (const { current, total } of this.tasks.values()) {
      totalCurrent += current
      totalCount += total
    }

    return {
      current: totalCurrent,
      total: totalCount,
      percentage: totalCount > 0 ? (totalCurrent / totalCount * 100).toFixed(1) : '0',
      elapsed: ((Date.now() - this.startTime) / 1000).toFixed(1),
    }
  }

  render() {
    const { current, total, percentage, elapsed } = this.getProgress()
    const barLength = 30
    const filled = Math.round(barLength * (Number(percentage) / 100))
    const empty = barLength - filled

    const bar = '█'.repeat(filled) + '░'.repeat(empty)
    const message = `${chalk.cyan('Build Progress')} [${bar}] ${percentage}% (${current}/${total}) ${elapsed}s`

    process.stdout.write(`\r${message}`)
  }

  finish() {
    this.render()
    console.log() // 新行
  }
}

