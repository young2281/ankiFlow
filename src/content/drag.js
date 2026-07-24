function initDrag({onDragStart, onCapture, onDragEnd}) {
    let down = false; 
    let moved = false; 
    document.addEventListener("mousedown", () =>{
        down = true;
        moved = false; 
    });
    document.addEventListener("mousemove", () =>{
        if(down && !moved) {
            moved = true;
            onDragStart();
        }
    });
    document.addEventListener("mouseup", () => {
        down = false;
        onDragEnd?.();
        const text = window.getSelection().toString().trim();
        if(text && moved) onCapture(text);
    })
} 
