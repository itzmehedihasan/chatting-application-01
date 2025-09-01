import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

const AllInput = styled(TextField) ({
  width: "350px",
});

const Input = ({text, type, className, variant, name, onChange, onFocus, onBlur, value}) => {
  return (
     <AllInput autoComplete="off" className={`${className}`} label={text} variant={variant} type={type} name={name} onChange={onChange} 
     onFocus={onFocus} onBlur={onBlur} value={value}  />
  )
}

export default Input