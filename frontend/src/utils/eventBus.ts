type EventCallback = (...args: any[]) => void;

class EventBus {
    private events: Map<string, EventCallback[]> = new Map();

    /**
     * 订阅事件
     * @param event 事件名称
     * @param callback 回调函数
     * @returns 取消订阅的函数
     */
    on(event: string, callback: EventCallback): () => void {
        if (!this.events.has(event)) {
            this.events.set(event, []);
        }
        this.events.get(event)!.push(callback);

        // 返回取消订阅的函数
        return () => {
            this.off(event, callback);
        };
    }

    /**
     * 取消订阅事件
     * @param event 事件名称
     * @param callback 要移除的回调函数
     */
    off(event: string, callback: EventCallback): void {
        const callbacks = this.events.get(event);
        if (callbacks) {
            const index = callbacks.indexOf(callback);
            if (index > -1) {
                callbacks.splice(index, 1);
            }
            if (callbacks.length === 0) {
                this.events.delete(event);
            }
        }
    }

    /**
     * 发布事件
     * @param event 事件名称
     * @param args 传递给回调函数的参数
     */
    emit(event: string, ...args: any[]): void {
        const callbacks = this.events.get(event);
        if (callbacks) {
            callbacks.forEach((callback) => {
                try {
                    callback(...args);
                } catch (error) {
                    console.error(`Error in event callback for ${event}:`, error);
                }
            });
        }
    }

    /**
     * 只订阅一次事件
     * @param event 事件名称
     * @param callback 回调函数
     */
    once(event: string, callback: EventCallback): void {
        const wrapper = (...args: any[]) => {
            callback(...args);
            this.off(event, wrapper);
        };
        this.on(event, wrapper);
    }

    /**
     * 清除所有事件监听器
     */
    clear(): void {
        this.events.clear();
    }
}

// 导出单例实例
export const eventBus = new EventBus();

// 导出类型和类（用于测试）
export type { EventCallback };
export { EventBus };

