import { useDispatch, useSelector } from "react-redux";
import { addMovie } from "./Store/Movies";
import { addUser } from "./Store/User";

export default function App() {
  const movies = useSelector((state) => state.movies.list);
  const users = useSelector((state) => state.user.list);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Movies</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>

      <button onClick={() => dispatch(addMovie({ id: 4, title: "NewMovie" }))}>
        Add Movie
      </button>

      <hr />

      <h1>Users</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <button onClick={() => dispatch(addUser({ id: 3, name: "NewUser" }))}>
        Add User
      </button>
    </>
  );
}
