import './App.css'
import {Button, DatePicker, Flex, Select} from "antd";
import {Epg, Layout} from "@nessprim/planby-pro";
import {DateRangeType, MyChannelType, MyProgramType, PlanbyZoomLevel, TimezoneOption} from "./types/schedule.types";
import dayjs from "dayjs";
import {useState} from "react";
import {ReloadOutlined} from "@ant-design/icons";
import {usePlanby} from "./hooks/useSchedule.ts";
import mockData from "./mocks/mockData.ts";
import ProChannelItem from "./components/ProChannelItem.tsx";
import ProLineItem from "./components/ProLineItem.tsx";
import ProLiveTimeItem from "./components/ProLiveTimeItem.tsx";
import ProTimelineItem from "./components/ProTimelineItem.tsx";
import ProProgramItem from "./components/ProProgramItem.tsx";

function GetDateRange(range: number, unit: dayjs.ManipulateType, offset: number = 0): DateRangeType {
    const base = dayjs().add(offset, unit);
    const end = base.endOf(unit);
    const start = base.startOf(unit).add(-range, unit);
    return [start, end];
}

function App() {
    const defaultDateRange = GetDateRange(25, 'day');
    const [dateRange, setDateRange] = useState<DateRangeType>(defaultDateRange);
    const [zoomLevel, setZoomLevel] = useState<PlanbyZoomLevel>(0);
    const [timezone, setTimezone] = useState<TimezoneOption>('Etc/UTC');
    const planby = usePlanby({
        request: async (_startDate, _endDate, setChannels, setPrograms) => {
            // Use mock data
            const channels: MyChannelType[] = mockData.map(x => ({
                uuid: x.printerId,
                isNestedChild: false,
                logo: '',
                data: x
            }))
            const jobs = mockData.flatMap(printer =>
                printer.printJobs.map(job => ({
                    ...job, printerId: printer.printerId,  // add printerId
                }))
            );
            const programs: MyProgramType[] = jobs.map(job => ({
                channelUuid: job.printerId,
                printerId: job.printerId,
                id: job.id,
                data: job,
                since: job.startTime,
                till: job.cleanTime,
                title: ''
            }))
            setChannels(channels);
            setPrograms(programs);
        },
        dateRange: defaultDateRange,
        width: 1100,
        height: 800,
        itemHeight: 90,
        sidebarWidth: 200,
        liveRefreshTime: 60,
        zoomLevel: zoomLevel,
        timezone: {
            zone: timezone,
            mode: 'utc',
            enabled: true
        }
    });

    return (
        <Flex vertical>
            <div>
                <DatePicker.RangePicker
                    value={dateRange}
                    onChange={(dates) => {
                        const newRange: DateRangeType = [dates![0]!, dates![1]!];
                        setDateRange(newRange);
                        planby.reload(newRange)
                    }}
                    disabledDate={(current, {from}) => {
                        if (from)
                            return Math.abs(current.diff(from, 'days')) > 31;
                        return false;
                    }}
                    allowClear={false}
                    allowEmpty={false}
                    showNow
                    defaultValue={defaultDateRange}
                    presets={[
                        {label: 'Next 30 Days', value: GetDateRange(30, 'day', 30)},
                        {label: 'Next 14 Days', value: GetDateRange(14, 'day', 14)},
                        {label: 'Next 7 Days', value: GetDateRange(7, 'day', 7)},
                        {label: 'Next 3 Days', value: GetDateRange(3, 'day', 3)},
                        {label: 'Default', value: GetDateRange(6, 'day', 3)},
                        {label: 'Last 3 Days', value: GetDateRange(3, 'day')},
                        {label: 'Last 7 Days', value: GetDateRange(7, 'day')},
                        {label: 'Last 14 Days', value: GetDateRange(14, 'day')},
                        {label: 'Last 30 Days', value: GetDateRange(30, 'day')}
                    ]}
                />
                <Select
                    options={[
                        {label: 'Level 0', value: 0},
                        {label: 'Level 1', value: 1},
                        {label: 'Level 2', value: 2},
                        {label: 'Level 3', value: 3},
                    ]}
                    value={zoomLevel}
                    onChange={setZoomLevel}
                    style={{
                        width: 200
                    }}
                />
                <Select
                    options={[
                        {label: 'Etc/UTC', value: 'Etc/UTC'},
                        {label: 'Europe/Paris', value: 'Europe/Paris'},
                        {label: 'Europe/London', value: 'Europe/London'},
                        {label: 'Asia/Dubai', value: 'Asia/Dubai'},
                        {label: 'America/New_York', value: 'America/New_York'},
                        {label: 'Asia/Kuala_Lumpur', value: 'Asia/Kuala_Lumpur'},
                    ]}
                    value={timezone}
                    onChange={setTimezone}
                    style={{
                        width: 200
                    }}
                />
            </div>
            <Epg isLoading={planby.isLoading} {...planby.getEpgProps()}
                 renderCornerBox={(props) => {
                     return <div style={{...props.style}}>
                         <Flex style={{height: '100%'}} align={'center'}>
                             <Button type={'primary'} icon={<ReloadOutlined/>} onClick={() => planby.reload()}/>
                         </Flex>
                     </div>
                 }}
            >
                <Layout
                    {...planby.getLayoutProps()}
                    renderChannel={({channel, ...rest}) => {
                        return <ProChannelItem key={channel.uuid} channel={channel} {...rest} />
                    }}
                    renderProgram={({program, ...rest}) => {
                        return <ProProgramItem key={program.data.id} program={program} {...rest} />
                    }}
                    renderLine={(props) => <ProLineItem {...props} />}
                    renderCurrentTime={(props) => <ProLiveTimeItem {...props} />}
                    renderTimeline={(props) => {
                        return <ProTimelineItem {...props} zoomLevel={zoomLevel}/>
                    }}
                />
            </Epg>
        </Flex>
    )
}

export default App
