import { Line } from "@nessprim/planby-pro";

const ProLineItem: React.FC<Line> = (props) => {
    const position = props.styles.position;
    return (
        <div
            style={{
                ...position,
                background: "#3A89D8",
            }}
        />
    );
};

export default ProLineItem;