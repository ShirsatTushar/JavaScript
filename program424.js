function SumDigits(no)
{
    let iSum = 0
    let iDigit=0
    
  while(no!=0)
  {
    iDigit = iDigit % 10
    no =Math.floor(no / 10) 
    iSum = iSum + iDigit
  }
  return iSum


    
}




let value = 123
let iret = 0
iret = SumDigitsDigits(value)
console.log("Summation of digits:"+iret)
