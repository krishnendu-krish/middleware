import { createStore, applyMiddleware } from "redux"
import counterReducer from "../reducers/counterReducer"
import { logger } from "../middleware/loggerMiddleware"
import { composeWithDevTools } from "@redux-devtools/extension"

const store = createStore(
  counterReducer,
  composeWithDevTools(applyMiddleware(logger))
)

export default store
