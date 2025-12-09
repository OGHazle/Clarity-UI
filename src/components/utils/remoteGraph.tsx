
interface RemoteGraphProps {
Service_Url : string
}
export const RemoteGraphViewer : React.FC<RemoteGraphProps>= ({Service_Url}) => {
  // URL zum eigenständigen Service (Schritt 1)
  const iframeSrc = `${Service_Url}`;

  
  return (
    
    <div className="w-full h-full flex flex-col">
      <header className="p-4 bg-slate-800 text-white">

      </header>
      
      <div className="flex-grow relative border-t border-gray-600">
        {/* Hier wird der Service geladen */}
        <iframe
          src={iframeSrc}
          title="Knowledge Graph Service"
          width="100%"
          height="100%"
          style={{ border: 'none' }}
          allowFullScreen
        />
      </div>
    </div>
  );
};
