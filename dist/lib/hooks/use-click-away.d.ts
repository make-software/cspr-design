export type ClickAwayProps = {
    eventType?: 'click';
    callback: () => void;
};
export declare function useClickAway({ eventType, callback }: ClickAwayProps): {
    ref: {
        readonly current: HTMLDivElement | null;
    };
};
//# sourceMappingURL=use-click-away.d.ts.map