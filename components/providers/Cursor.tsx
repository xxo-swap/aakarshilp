import { useRef } from "react";



function Cursor () {
    const cursorRef = useRef(null)

    

    return 
    <div ref={cursorRef} className="">
        Cursor Provider
    </div>
}

export default Cursor;  