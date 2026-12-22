
function makeWallet(start) {

    let amount = start;

    return {
        add: function(x) {
            amount += x;
            console.log("Money added:", x);
        },

        spend: function(x) {

            if (x > amount) {
                console.log("Insufficient balance");
                return;
            }

            amount -= x;
            console.log("Money spent:", x);
        },

        balance: function() {
            return amount;
        }
    };
}

function question3() {

    const wallet = makeWallet(1000);

    wallet.add(500);
    console.log("Balance:", wallet.balance());

    wallet.spend(300);
    console.log("Balance:", wallet.balance());

    wallet.spend(2000);
    console.log("Final Balance:", wallet.balance());
}

module.exports = question3;
