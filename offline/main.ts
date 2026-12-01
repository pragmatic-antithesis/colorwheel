import { mount } from "svelte";
import '../src/app.css';
import Page from '../src/routes/+page.svelte';

mount(Page, { target: document.getElementById('app')! });
