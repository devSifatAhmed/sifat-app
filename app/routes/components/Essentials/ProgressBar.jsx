import '../Style/progress_bar.css'
export default function ProgressBar(){
    return(
        <div className="custom_progress_bar" style={{"---": "30%"}}>
            <div className="custom_progress_bar_fill"></div>
        </div>
    );
}