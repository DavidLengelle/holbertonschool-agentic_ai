import { mount } from "svelte";

import App from "./App.svelte";

import "./global.css";
import "bootstrap-icons/font/bootstrap-icons.css";

mount(App, { target: document.getElementById("app") });
