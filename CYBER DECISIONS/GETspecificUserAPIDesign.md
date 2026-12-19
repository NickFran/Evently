The intended result is to have a URL that people can visit for a specific user that looks something like this.

https://evently/users/exampleUser

We have to keep in mind that when we're referencing a specific user, that not only includes potentially a specific webpage dedicated to that user, but also the data associated with their account.

This differentiation is relevant because it represents two different representations of a user: the visual representation that an end user is supposed to interact with/visualize, and the data representation of the user, which is used to structure the webpage by inserting the data into the webpage to make it look like it's personalized to the user being viewed. This is the underlying structure to personal profile pages on social media apps.

The typical architecture is,
* The browser displays a simple and clean URL, such as /users/exampleuser.
* The frontend requests profile data from an API endpoint, such as /api/v1/users/exampleuser.

/users/exampleuser gives you the webpage
/api/v1/users/exampleuser gives you JSON of their account information. (this includes things like: bio, pfp picture, number of friends, ect)

By requesting the endpoint and including the specific user that is needed, the front-end webpage representing a user can pull the information it needs out of the back-end to render it on the page. This is how profile pages work.

One way to implement this API endpoint is the following:
```js
router.get('api/v1/users/:id', (req, res) => {

});
```

By requesting this endpoint with a users UUID, it will return their profile data.

But here's the issue. Who in the world wants to look at a UUID that is so long?, considering the fact they typically look like this: `be836397-6ab4-4b86-922e-32c647618e4b`.

Do we really want to look at URLs like that? no.
Especially because if a user on a social platform set their username to "Morgan Bentley", you would expect their profile page to be something like: `/users/exampleuser/MorganBentley/`.

So the endpoint to get that data should probably be named such as well.

Here's an example of what it could look like,
```js
router.get('/users/:username', (req, res) => {

});
```

So, your friends list includes profile pictures of all your friends that will direct you to their profile page, their profile page has a clean URL, and the data rendered in that page came from an API that includes their data.

Great we have declared the obvious, "usernames are more clean than UUIDs".

But this conversation has yet to properly define what the API endpoint to the profile data should look like, only what the URL should look like the end users use.

So Again,
One way to implement this API endpoint is the following:
```js
router.get('api/v1/users/:id', (req, res) => {

});
```

So for example,
```JSON  
  {
    "id": "be836397-6ab4-4b86-922e-32c647618e4b",
    "email": "example@example.com",
    "username": "exampleuser",
    "password_hash": "examplehash",
    "created_at": "2026-12-06 14:48:26.13567-05",
    "updated_at": "2026-12-06 14:48:26.13567-05",
    "bio":"hello, I am an example user!",
    "pfpPictureURL":"public/media/pfp/1f89e1g1fada55fsad4.webp"
  }
```

The above data structure serves as a representation of the data of a user's account. This is what our API endpoint can query against.

and example query for the frontend to render,
```sql
SELECT username, bio, pfpPictureURL
FROM users
WHERE id = $specifiedID;
```
So we get back,
```JSON
{
"username": "exampleuser",
"bio":"hello, I am an example user!",
"pfpPictureURL":"public/media/pfp/1f89e1g1fada55fsad4.webp"
}
```

There we go.


So in the end,
```js
router.get('/users/:username', (req, res) => {

});
```
Is for our profilePage

and,

```js
router.get('api/v1/users/:id', (req, res) => {

});
```

Is for the API endpoint to get the data to populate that page.

Solved: A full full-stack, front to back data flow.

### Cyber Security Implications
What might seem like a good architecture for a web application perhaps to most, contains (to the few that can see it), a rather concerning lapse in information exposure that attackers are given.

Remember what we're actually doing here. 
What we have here are two different endpoints that are targeting a user. One is their web page. The other is the endpoint that gets their data. The cybersecurity implications of this are not good, specifically because by following this architecture, we unknowingly provide a potential oracle to all attackers gaining intel on our backend infrastructure, because by structuring the data flow in this specific fashion, we inevitably allow attackers to accurately map account usernames to their respective internal UUID numbers within the database. 

Look back at our example DB schema
```JSON  
  {
    "id": "be836397-6ab4-4b86-922e-32c647618e4b",
    "email": "example@example.com",
    "username": "exampleuser",
    "password_hash": "examplehash",
    "created_at": "2026-12-06 14:48:26.13567-05",
    "updated_at": "2026-12-06 14:48:26.13567-05",
    "bio":"hello, I am an example user!",
    "pfpPictureURL":"public/media/pfp/1f89e1g1fada55fsad4.webp"
  }
```

By following this architecture, 
Attackers can build oracle-like fingerprints of a user such as:
    "id": "be836397-6ab4-4b86-922e-32c647618e4b",
    "username": "exampleuser",

This is not appropriate and gives attackers too much insight into internal state within the backend.


Critics: "Well, theres no way to break in, so it doesnt matter..."
No? you dont think it matters?
Well, you better hope attackers never succsessfully achieve SQLi, IDOR or other web-based attacks on your website,
Because if they attempt to and it works, and they get past security layers and begin using what they know to tunnel deeper, guess what information they are going to use...

*If users have multiple isntances of PII within their DB records, and a request for a specific user is needed, structure all queries to look for matches using a single instance of their PII, Do Not Mix.*

*For requests handled in the frontend, It can be user_id, UUID, username, displayName or anything else, but pick one and stick to it.*