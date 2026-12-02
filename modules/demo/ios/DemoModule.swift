import ExpoModulesCore

public class DemoModule: Module {
  public func definition() -> ModuleDefinition {
    Name("Demo")

    Function("getModel") {
      return UIDevice.current.model
    }
  }
}
