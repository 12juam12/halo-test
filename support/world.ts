import { World, setWorldConstructor } from '@cucumber/cucumber';

export class CustomWorld extends World {
    public searchTerm?: string;
    public productTitle?: string;
}

setWorldConstructor(CustomWorld);
