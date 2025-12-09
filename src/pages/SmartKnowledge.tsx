import { Template } from "../assets/templates/PageTemplate.tsx";
import { RemoteGraphViewer } from "../components/utils/remoteGraph.tsx";

import { useTheme } from "../colors/schemes.tsx";

// ✅ Interne Komponente - wird INNERHALB von Template gerendert

const RemoteGraphProps = {
    Service_Url: "https://althaus-media.com/frontend/"

}
    


  
export function SmartKnowledgeContent() {
    const { cardTheme } = useTheme();
    return (
        <div className="col-start-2 col-span-3 row-span-5 row-start-2 p-4 overflow-y-auto rounded-md">
            <div className={`w-full h-full ${cardTheme} p-4 rounded-lg shadow-md`}>
                <RemoteGraphViewer {...RemoteGraphProps} />
            </div>
        </div>
    );
}

// ✅ Exportierte Komponente - wrapped Template
export function SmartKnowledge() {
  return (
    <Template>
      <SmartKnowledgeContent />
    </Template>
  );
}