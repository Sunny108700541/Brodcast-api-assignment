Tech Stack
---------------------------

Node.js + Express

MongoDB + Mongoose

Axios (for SMS API call)

indian-pincode-validator (for pincode data)

SETUP
----------------------
1. clone repo
2. npm install
3.Start MongoDB locally (or connect to Atlas). if using atlas put your srv 

Run server
npm run dev



API END POINTS
--------------------------

To create customers 

POST http://localhost:5000/api/customers
Req body
{
  "name": "Sunny",
  "phoneNumber": "9999999999",
  "zipCodes": ["110016", "110085"]
}


response->{
    "message": "Customer created successfully",
    "customer": {
        "name": "Sunny",
        "phoneNumber": "9999999999",
        "zipCodes": [
            110016,
            110085
        ],
        "_id": "68a8737205e8bd1f1bdf30f6",
        "__v": 0
    }
}



Api Brodcast -->POST http://localhost:5000/api/broadcast

  req body --->      { "orderPincode": 110001 }


Notes

SMS API call is made with dummy data (not real SMS).

This project is meant for demo/assignment purposes only.