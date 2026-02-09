import '../Style/progress_bar.css'
export default function ProgressBar({
    progress = 30
}){
    const progressed = progress+"%"
    return(
        <div className="custom_progress_bar" style={{"---": progressed}}>
            <div className="custom_progress_bar_fill"></div>
        </div>
    );
}