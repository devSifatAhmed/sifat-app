function HrLine({
    width = "calc(100% + 40px)",
    height = "1px",
    background = "#00000017",
    margin = "15px 0",
    position = "relative",
    left = "-20px"
}){
    return(
        <div style={
            {
                width,
                height,
                background,
                margin,
                position,
                left
            }
        }></div>
    );
}
export default HrLine