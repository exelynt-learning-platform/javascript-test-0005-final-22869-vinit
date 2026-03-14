let output = '', num = 1;

for(let i = 0; i < 5; i++) {
    /*prints i+1 numbers in current row (increases with each row) */
    for(let j = 0; j <= i; j++) 
        output += num++ + ' ';  /* Append current number + space, then increment counter */
    
    output += '\n';  /* Add newline after completing each row */
}

console.log(output);
