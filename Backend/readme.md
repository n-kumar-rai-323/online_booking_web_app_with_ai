#http verbs
get
post
put
patch
delete

#status code
200: success
201: created
202: not cootain
300: redirect
400: client bad request
402: unauthorized
404: NOTFOUND
409: conflict
500: server(internal server error)


#headers:
content-type: body
authorization: request(token)
cookie: request
set-cookie: response
access-control-allow-origin: response(cors)


#topics to understand:
route: Defines the URL and HTTP method.
middleware: Runs between the request and controller; can inspect or modify requests.
validation: Checks whether incoming data follows required rules.
controller: Handles the request and sends the response.
service: Contains business logic and performs application operations.


#packages:
1 dotenv
2 npm i pg: for postgres
3 npm i -D @types/pg: to run typescipt commands and features of pg



falsy values = 0,"",false,NaN,undefined,,null

?? is used for both truthy values
and || is used for atleast one falsy value