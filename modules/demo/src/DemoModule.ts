import { NativeModule, requireNativeModule } from 'expo';

declare class DemoModule extends NativeModule<{}> {}

export default requireNativeModule<DemoModule>('Demo');
