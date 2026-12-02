import { registerWebModule, NativeModule } from 'expo';

// DemoModule is not available on the web platform.
class DemoModule extends NativeModule<{}> {}

export default registerWebModule(DemoModule, 'DemoModule');
