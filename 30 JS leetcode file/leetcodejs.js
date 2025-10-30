let counter = function(n) {
    return function(){
        return n++
    }
}

const counted = counter(2)
console.log(counted())
console.log(counted())
console.log(counted())
console.log(counted())

(function () {
    console.log("hello world")
}) ();