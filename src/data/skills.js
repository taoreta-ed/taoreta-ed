import JavascriptOriginal from 'devicons-react/icons/JavascriptOriginal';
import PythonOriginal from 'devicons-react/icons/PythonOriginal';
import JavaOriginal from 'devicons-react/icons/JavaOriginal';
import COriginal from 'devicons-react/icons/COriginal';
import DartOriginal from 'devicons-react/icons/DartOriginal';
import KotlinOriginal from 'devicons-react/icons/KotlinOriginal';
import Html5Original from 'devicons-react/icons/Html5Original';
import Css3Original from 'devicons-react/icons/Css3Original';
import NodejsOriginal from 'devicons-react/icons/NodejsOriginal';
import ExpressOriginal from 'devicons-react/icons/ExpressOriginal';
import MysqlOriginal from 'devicons-react/icons/MysqlOriginal';
import FirebaseOriginal from 'devicons-react/icons/FirebaseOriginal';
import MatplotlibOriginal from 'devicons-react/icons/MatplotlibOriginal';
import GitOriginal from 'devicons-react/icons/GitOriginal';
import GithubOriginal from 'devicons-react/icons/GithubOriginal';
import GitlabOriginal from 'devicons-react/icons/GitlabOriginal';
import PostmanOriginal from 'devicons-react/icons/PostmanOriginal';
import UbuntuOriginal from 'devicons-react/icons/UbuntuOriginal';
import FlutterOriginal from 'devicons-react/icons/FlutterOriginal';
import UnityOriginal from 'devicons-react/icons/UnityOriginal';
import GooglecloudOriginal from 'devicons-react/icons/GooglecloudOriginal';
import AzureOriginal from 'devicons-react/icons/AzureOriginal';
import ReactOriginal from 'devicons-react/icons/ReactOriginal';
import TailwindcssOriginal from 'devicons-react/icons/TailwindcssOriginal';
import VitejsOriginal from 'devicons-react/icons/VitejsOriginal';

// Íconos por nombre de tecnología (se usan en habilidades y proyectos).
export const techIcons = {
  JavaScript: JavascriptOriginal,
  Python: PythonOriginal,
  Java: JavaOriginal,
  C: COriginal,
  Dart: DartOriginal,
  Kotlin: KotlinOriginal,
  HTML: Html5Original,
  CSS: Css3Original,
  'Node.js': NodejsOriginal,
  'Express.js': ExpressOriginal,
  MySQL: MysqlOriginal,
  Firebase: FirebaseOriginal,
  Matplotlib: MatplotlibOriginal,
  Git: GitOriginal,
  GitHub: GithubOriginal,
  GitLab: GitlabOriginal,
  Postman: PostmanOriginal,
  'Linux (Ubuntu)': UbuntuOriginal,
  Flutter: FlutterOriginal,
  Unity: UnityOriginal,
  gcp: GooglecloudOriginal,
  azure: AzureOriginal,
  React: ReactOriginal,
  Tailwind: TailwindcssOriginal,
  Vite: VitejsOriginal,
};

// Logos que se pierden sobre fondo oscuro: los monocromos se invierten y los de color se aclaran
// (clases en index.css; no afectan al modo claro).
export const techIconClass = {
  'Express.js': 'icon-mono',
  GitHub: 'icon-mono',
  Unity: 'icon-mono',
  Java: 'icon-dim',
  MySQL: 'icon-dim',
};

// Grupos tal como aparecen en el CV. Las entradas con `key` se traducen
// desde `skills.items` del diccionario; las demás son nombres propios.
export const skillGroups = [
  {
    id: 'languages',
    items: ['JavaScript', 'Python', 'Java', 'C', 'Dart', 'Kotlin', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    items: ['Node.js', 'Express.js', 'MySQL', { key: 'dataModeling' }, { key: 'orms' }, 'Firebase', 'Matplotlib'],
  },
  {
    id: 'tools',
    items: ['Git', 'GitHub', 'GitLab', 'Postman', 'Linux (Ubuntu)', 'Claude Code', 'Flutter', 'Unity'],
  },
  {
    id: 'ai',
    items: [{ key: 'localModels' }, { key: 'validatedJson' }],
  },
  {
    id: 'cloud',
    items: [{ key: 'gcp', icon: 'gcp' }, { key: 'azure', icon: 'azure' }, { key: 'agile' }],
  },
];
