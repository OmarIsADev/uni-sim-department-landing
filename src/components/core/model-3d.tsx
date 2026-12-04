import { Component, Suspense, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const MODEL_PATH = "/models";
const models = ["lotus-flower", "bench", "mexican-hat"];

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function BlenderModel({ model }: { model: string }) {
  const { scene } = useGLTF(`${MODEL_PATH}/${model}.glb`);
  const cloned = scene.clone();

  cloned.traverse((obj) => {
    if ("isMesh" in obj && obj.isMesh && "material" in obj && obj.material) {
      const mat = obj.material as { wireframe?: boolean };
      mat.wireframe = false;
    }
  });

  return <primitive object={cloned} scale={1.2} position={[0, -0.3, 0]} />;
}

function ModelErrorFallback({ model }: { model: string }) {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 text-muted-foreground whitespace-nowrap">
        <AlertCircle className="size-6 text-destructive" />
        <span className="font-mono text-xs tracking-wider uppercase">
          Failed to load {model}.glb
        </span>
      </div>
    </Html>
  );
}

function ModelLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 text-muted-foreground whitespace-nowrap">
        <Loader2 className="size-6 animate-spin text-primary" />
        <span className="font-mono text-xs tracking-wider uppercase">
          Loading model...
        </span>
      </div>
    </Html>
  );
}

function Model3D() {
  const [autoRotate, setAutoRotate] = useState(true);
  const [model, setModel] = useState(models[0]);

  return (
    <section id="3dmodel" className="flex flex-col gap-4">
      <div className="flex w-full justify-between items-end max-sm:flex-col max-sm:items-start gap-2">
        <div>
          <h2>3D Graphics Lab</h2>
          <p className="text-sm text-muted-foreground">
            Interactive WebGL viewport — drag to orbit, scroll to zoom.
          </p>
        </div>

        <div className="flex gap-2">
          <Select value={model} onValueChange={setModel}>
            <Button size="sm" asChild>
              <SelectTrigger size="sm" className="capitalize">
                <SelectValue placeholder="Select Model" />
              </SelectTrigger>
            </Button>
            <SelectContent>
              <SelectGroup>
                {models.map((m) => (
                  <SelectItem key={m} value={m} className="capitalize">
                    {m.split("-").join(" ")}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button
            size="sm"
            variant={"outline"}
            onClick={() => setAutoRotate((prev) => !prev)}
          >
            {autoRotate ? "Auto-Rotate: On" : "Auto-Rotate: Off"}
          </Button>
        </div>
      </div>

      <Card className="h-115 w-full p-0 overflow-hidden bg-muted/20">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 1.8, 4.2], fov: 45 }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />

          <ModelErrorBoundary
            key={model}
            fallback={<ModelErrorFallback model={model} />}
          >
            <Suspense fallback={<ModelLoader />}>
              <BlenderModel model={model} />
            </Suspense>
          </ModelErrorBoundary>

          <ContactShadows
            position={[0, -0.75, 0]}
            opacity={0.4}
            scale={8}
            blur={2}
            far={4}
          />
          {/* <Environment preset="studio" /> */}
          <OrbitControls
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={1.5}
            minDistance={2}
            maxDistance={16}
          />
        </Canvas>
      </Card>
    </section>
  );
}

export default Model3D;
