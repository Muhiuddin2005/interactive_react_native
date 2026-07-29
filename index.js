import { AppRegistry } from 'react-native';
import App from './src/App'; // Updated relative path to src
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
AppRegistry.registerComponent('main', () => App);

