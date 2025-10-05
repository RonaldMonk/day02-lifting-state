
import './InputComponent.css'
function InputComponent(props) {
  
  return (
    <div className="input">
      <input type="text" onChange={props.handleChange} value={props.textboxContent} />
    </div>
  )
}

export default InputComponent