import { useTelemetry } from "../utilities/TelemetryProvider";

type Props = {
    title: string;
    id: string;
    trueColor?: string;
    falseColor?: string;
    undefinedColor?: string;
}

/** Displays a boolean value provided and updated by the parent component. */
export default function BoolTile({ title, id, trueColor, falseColor, undefinedColor }: Props) {
    const values = useTelemetry();
    const value = values[id];

    return (
        <div className="tile" aria-live="polite" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <h3 style={{ margin: 4 }}>{title}</h3>
            <div 
                className="bool" 
                style={{ backgroundColor: value === undefined ? (undefinedColor || 'lightgray') : value ? trueColor || 'lightgreen' : falseColor || 'lightcoral', width: "90%", height: "60%" }}
            ></div>
        </div>
    );
}