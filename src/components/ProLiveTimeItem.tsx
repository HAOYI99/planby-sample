import {CurrentTimeBox, CurrentTimeContent, CurrentTimeIndicator,} from "@nessprim/planby-pro";

const ProLiveTimeItem: React.FC<CurrentTimeIndicator> = (props) => {

    const {styles, isVerticalMode} = props;
    const position = styles.position;

    return (
        <CurrentTimeBox {...position}>
            <CurrentTimeContent
                isVerticalMode={isVerticalMode}
                style={{color: "#3A89D8", fontSize: 14, top: -3}}
            >
                Now
            </CurrentTimeContent>
        </CurrentTimeBox>
    );
};

export default ProLiveTimeItem;