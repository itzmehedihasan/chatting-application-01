import MuiButton from '@mui/material/Button';

const Button = ({className, text, onClick, type }) => {
  return (
      <MuiButton className={`${className}`} variant="contained" onClick={onClick} type={type}> {text} </MuiButton>
  )
}

export default Button