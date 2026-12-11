// as you can see here promise only is executed once.
// so in next step, we put it inside the function.

// evenNumberPromise
//         .then(result => updateAlert(result))
//         .catch(err => updateAlert(err))

function generateRandomNumber() {
  var random = Math.floor(Math.random() * 100 + 1);
  return random;
}

function printRandomNumber() {
  var evenNumberPromise = new Promise(function (resolve, reject) {
    //Do some stuff (usually async stuff)
    var number = generateRandomNumber();

    if (number % 2 == 0) {
      //Resolved!
      resolve('Even Number! Random Number: ' + number);
    } else {
      //Reject!
      reject('Odd Number! Random Number: ' + number);
    }
  });

  evenNumberPromise
    .then((result) => updateAlert(result))
    .catch((err) => updateAlert(err));
}

function updateAlert(text) {
  //Pull alert object form page
  document.getElementById('alert').innerText = text;
}
