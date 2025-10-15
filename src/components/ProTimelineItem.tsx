import {
    CurrentTime,
    Timeline,
    TimelineBox,
    TimelineDivider,
    TimelineDividers,
    TimelineTime,
    TimelineWrapper,
    useTimeline
} from "@nessprim/planby-pro";
import {PlanbyZoomLevel} from "../types/schedule.types.ts";

const ProTimelineItem: React.FC<Timeline & { zoomLevel: PlanbyZoomLevel }> = (props) => {
    const {
        time,
        dividers,
        timelineHeight,
        timelineDividers,
        getTime,
        getTimelineProps,
        getCurrentTimeProps,
    } = useTimeline(props);

    const {
        isToday,
        isBaseTimeFormat,
        isCurrentTime,
        isTimelineVisible,
        isVerticalMode,
        hourWidth,
    } = props;


    function getDate(strTime: string) {
        const [day, month] = strTime.split('.');
        const date = props.days.find(x => {
            const [_, mm, dd] = x.split('-');
            return mm === month && dd === day;
        });
        return date || strTime;
    }

    function getHourIntervalByZoomLevel(): number {
        let indexValue = 2;
        switch (props.zoomLevel) {
            case 0:
                indexValue = 8;
                break;
            case 1:
                indexValue = 4;
                break;
            case 2:
                indexValue = 2;
                break;
            case 3:
                indexValue = 1;
                break;
        }
        return indexValue;
    }

    const renderTime = (item: string | number, index: number) => {

        const labels = getHourIntervalByZoomLevel();
        if (index % labels !== 0) return null;

        const {isNewDay, time} = getTime(item);
        const position = {left: hourWidth * index, width: hourWidth};
        const isVisible = isTimelineVisible(position);
        if (!isVisible) return null;
        return (
            <TimelineBox
                key={index}
                isToday={isToday}
                isCurrentTime={isCurrentTime}
                isVerticalMode={isVerticalMode}
                timelineHeight={timelineHeight}
                width={position.width}
                left={position.left}
            >
                <TimelineTime
                    isVerticalMode={isVerticalMode}
                    isNewDay={isNewDay}
                    isBaseTimeFormat={isBaseTimeFormat}
                    style={{
                        left: isNewDay ? -36 : -18,
                    }}
                >
                    <span style={{whiteSpace: 'nowrap'}}>{isNewDay ? getDate(time) : time}</span>
                </TimelineTime>
                <TimelineDividers isVerticalMode={isVerticalMode}>
                    {renderDividers(isNewDay)}
                </TimelineDividers>
            </TimelineBox>
        );
    };

    const renderDividers = (isNewDay: boolean) =>
        dividers.map((_, index) => (
            <TimelineDivider
                key={index}
                isVerticalMode={isVerticalMode}
                isNewDay={isNewDay}
                width={hourWidth / timelineDividers}
                left={index * (hourWidth / timelineDividers)}
            />
        ));

    return (
        <TimelineWrapper {...getTimelineProps()}>
            {isCurrentTime && isToday && <CurrentTime {...getCurrentTimeProps()} />}
            {time.map((item, index) => renderTime(item, index))}
        </TimelineWrapper>
    );
};

export default ProTimelineItem;