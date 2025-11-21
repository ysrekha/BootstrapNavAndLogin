var loggedIn = false;
var NumberOfTimesLoggedIn = 0;

while (!loggedIn ) {

// console.log (`Number of times you tried wrong password is: ${NumberOfTimesLoggedIn}`)
    var username = prompt('Username:');

    var password = prompt('Password:');

    if (username == 'samy123' && password == '12345') {

        alert('Welcome back, ' + username);

        loggedIn = true;

    } else if (NumberOfTimesLoggedIn == 2){
        alert (`You attempted 3 too many wrong credentials. You are LockedOut!!`)
        break;
        //loggedIn = true;
    }

    else{
        alert('Inaccurate credentials!');
        NumberOfTimesLoggedIn++;
        

    }
}
