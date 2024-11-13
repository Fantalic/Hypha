export  default function Application() {
    const color1 = "red";
    const color2 = "blue";
    return (
        <div>
        <p>Hello world!</p>
        <button color={color1} onClick={() => alert("First button was clicked!")}>
            Learn more
        </button>
        <button color={color2} elevated={true}>
            Another button
        </button>
        </div>
    );
}