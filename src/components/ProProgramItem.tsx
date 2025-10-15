import {ProgramContent, ProgramItem, useProgram} from "@nessprim/planby-pro";
import {Position} from "@nessprim/planby-pro/dist/Epg/helpers/types";
import {MyProgramWithData} from "../types/schedule.types.ts";
import {FormatDurationAsTimeSpan, GetDurationBetween} from "../hooks/useSchedule.ts";
import {Flex, Typography} from "antd";
import {ClockCircleOutlined} from "@ant-design/icons";


const ProProgramItem: React.FC<ProgramItem> = ({program, ...rest}) => {

    const {isLive, styles} = useProgram({program, ...rest});
    const position = styles.position as Position;
    const programData = program.data as MyProgramWithData;
    const {data: printJob} = programData;

    const totalPrintedDuration = GetDurationBetween(printJob.startTime, printJob.cleanTime);

    return (
        <div
            style={{
                boxSizing: 'border-box',
                overflow: 'hidden',
                zIndex: 1,
                position: 'absolute',
                paddingBlock: 7,
                ...position
            }}
        >
            <ProgramContent
                isLive={isLive}
                onClick={() => {
                    console.log(printJob)
                }}
                width={position.width}
                style={{
                    border: 'none',
                    borderInline: '1px solid white',
                    background: '#9ba5d5',
                    padding: 0,
                }}
            >
                <Flex style={{height: 70, paddingBlock: 8, paddingInline: 24}} gap={10} vertical>
                    <Typography.Text ellipsis>
                        <Typography.Text style={{fontWeight: 600, color: 'white'}}>
                            {printJob.jobName}
                        </Typography.Text>
                    </Typography.Text>
                    <Flex gap={4} style={{fontWeight: 600, color: 'white', fontSize: 14}}>
                        <ClockCircleOutlined/>
                        <span >{FormatDurationAsTimeSpan(totalPrintedDuration, 'HH[h] mm[m]')}</span>
                    </Flex>
                </Flex>
            </ProgramContent>

        </div>
    );
};

export default ProProgramItem;