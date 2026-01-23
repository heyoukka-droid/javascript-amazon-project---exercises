import { formatCurrency } from "../scripts/utils/money.js";

console.log('test suite: formatCurrency')
console.log('converts cents into dollars')
if (formatCurrency(2095) === '20.95')
{
  console.log('corrrect')
} else 
{
  console.log('wrung')
}

console.log('works with 0')
if (formatCurrency(0) === '0.00')
{
  console.log('yos');
} else 
{
  console.log('nou')
}


console.log('converts cents wuith decimals into dollars')
if (formatCurrency(2000.5) === '20.01')
{
  console.log('yos');
} else 
{
  console.log('nou')
}


console.log('test if rounds down')
if (formatCurrency(2000.4) === '20.00')
{
  console.log('yos');
} else 
{
  console.log('nou')
}