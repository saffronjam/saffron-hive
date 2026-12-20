declare global {
  namespace App {
    interface PageState {
      cleaningStep?: "start" | "rooms" | "options";
      dashboardRoomId?: string;
      mapRoomId?: string;
      sceneCreateStage?: "start" | "look" | "targets" | "adjust" | "name";
    }
  }
}

export {};
