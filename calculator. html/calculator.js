function appendValue(value) {
  let current = result.innerText;
  let lastChar = current[current.length - 1];
  let operators = ['+', '-', '*', '/'];

  // prevent adding dot two times in one number
  if (value === '.') {
    let parts = current.split(/[\+\-\*\/]/);
    let lastPart = parts[parts.length - 1];
    if (lastPart.includes('.')) {
      return;
    }
  }

  // stop typing two signs like ++ or -- together
  if (operators.includes(lastChar) && operators.includes(value)) {
    return;
  }

  // remove 0 at start unless it’s decimal
  if (current === '0' && value !== '.') {
    result.innerText = value;
  } else {
    result.innerText += value;
  }
}
clearResult = () => {
  result.innerText = '0';
}
calculate = () => {
  let expression = result.innerText;
  try {
    // replace ÷ with / and × with *
    expression = expression.replace(/÷/g, '/').replace(/×/g, '*');
    let answer
    = eval
(expression);
    result.innerText = answer;
  } catch (error) {
    result.innerText = 'Error';
  }     


}