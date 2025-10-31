
const Button = ({ text, value, setValue }) => {

  const check = () => {
    switch (text) {
      case 'Decrement':
        return setValue(value - 1);
      case 'Reset':
        return setValue(0);
      case 'Increment':
        return setValue(value + 1);
    }
  }

  return <button onClick={check}>{text}</button>;
}

export default Button;
