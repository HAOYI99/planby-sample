import {ChannelBox, ChannelItem} from "@nessprim/planby-pro";
import {MyChannelWithData} from "../types/schedule.types.ts";
import {Flex} from "antd";

const ProChannelItem: React.FC<ChannelItem> = ({channel}) => {

    const {data, position} = channel as MyChannelWithData;

    return (
        <ChannelBox {...position} style={{paddingBlock: 5, backgroundColor: 'transparent'}}>
            <Flex style={{
                boxSizing: 'border-box',
                boxShadow: '4px 4px 4px rgba(0, 0, 0, 0.25)',
                paddingLeft: 15,
                paddingRight: 5,
                paddingBlock: 8,
                width: '100%',
                height: '100%',
                border: '1px solid rgba(201,206,206)',
                borderRadius: 8,
                backgroundColor: 'white',
            }}>
                <span style={{fontWeight: 500}}>{data.name}</span>
            </Flex>
        </ChannelBox>
    );
};

export default ProChannelItem;