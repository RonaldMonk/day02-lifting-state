import './ShowInput.css'
function ShowInput(props) {
  return (
    <div className="displaySection">
      <p>This is the ShowInput component</p>
      <p>Text: {props.textboxContent}</p>
    </div>
  )
}

export default ShowInput