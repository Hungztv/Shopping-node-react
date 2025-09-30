export const GetallUser = (req, res) => {
  res.send("Hello from auth route");
};
export const CreateUser = (req, res) => {
    res.json({ message: "POST request to the auth route" });
};
export const UpdateUser = (req, res) => {
    res.json({ message: "PUT request to the auth route" });
};
export const DeleteUser = (req, res) => {
    res.json({ message: "DELETE request to the auth route" });
}
