export interface Topic {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  estimatedTime: string;
  content: {
    introduction: string;
    sections: {
      title: string;
      content: string;
      code?: {
        language: string;
        snippet: string;
      };
    }[];
  };
}

export const categories = [
  { id: 'javascript', name: 'JavaScript', icon: 'Code2' },
  { id: 'python', name: 'Python', icon: 'FileCode' },
  { id: 'frontend', name: 'Frontend', icon: 'Layout' },
  { id: 'backend', name: 'Backend', icon: 'Server' },
  { id: 'cloud', name: 'Cloud', icon: 'Cloud' },
  { id: 'ia', name: 'IA & ML', icon: 'Brain' },
  { id: 'arquitectura', name: 'Arquitectura', icon: 'Building' },
];

export const topics: Topic[] = [
  {
    id: 'js-closures',
    title: 'Closures en JavaScript',
    description: 'Comprende cómo funcionan los closures y su aplicación práctica en JS',
    category: 'javascript',
    difficulty: 'Intermedio',
    estimatedTime: '15 min',
    content: {
      introduction: 'Un closure es una función que tiene acceso a variables de su ámbito externo, incluso después de que la función externa haya terminado de ejecutarse.',
      sections: [
        {
          title: 'Concepto básico',
          content: 'Los closures permiten que una función "recuerde" el entorno en el que fue creada. Esto es fundamental para la encapsulación y el patrón de módulo en JavaScript.',
          code: {
            language: 'javascript',
            snippet: `function crearContador() {
  let contador = 0;
  
  return function() {
    contador++;
    return contador;
  };
}

const miContador = crearContador();
console.log(miContador()); // 1
console.log(miContador()); // 2`
          }
        },
        {
          title: 'Aplicaciones prácticas',
          content: 'Los closures son útiles para crear funciones factory, implementar privacidad de datos y en programación funcional.',
          code: {
            language: 'javascript',
            snippet: `function crearMultiplicador(factor) {
  return function(numero) {
    return numero * factor;
  };
}

const duplicar = crearMultiplicador(2);
const triplicar = crearMultiplicador(3);

console.log(duplicar(5));  // 10
console.log(triplicar(5)); // 15`
          }
        }
      ]
    }
  },
  {
    id: 'python-decorators',
    title: 'Decoradores en Python',
    description: 'Aprende a usar decoradores para extender funcionalidad de forma elegante',
    category: 'python',
    difficulty: 'Avanzado',
    estimatedTime: '20 min',
    content: {
      introduction: 'Los decoradores son una característica poderosa de Python que permite modificar el comportamiento de funciones o clases.',
      sections: [
        {
          title: 'Sintaxis básica',
          content: 'Un decorador es una función que toma otra función y extiende su comportamiento sin modificarla explícitamente.',
          code: {
            language: 'python',
            snippet: `def mi_decorador(func):
    def wrapper():
        print("Antes de la función")
        func()
        print("Después de la función")
    return wrapper

@mi_decorador
def saludar():
    print("¡Hola!")

saludar()
# Output:
# Antes de la función
# ¡Hola!
# Después de la función`
          }
        },
        {
          title: 'Decoradores con argumentos',
          content: 'Puedes crear decoradores más flexibles que acepten argumentos y trabajen con funciones que también reciban parámetros.',
          code: {
            language: 'python',
            snippet: `def repetir(veces):
    def decorador(func):
        def wrapper(*args, **kwargs):
            for _ in range(veces):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorador

@repetir(3)
def mensaje(texto):
    print(texto)

mensaje("Hola Mundo")
# Imprime "Hola Mundo" 3 veces`
          }
        }
      ]
    }
  },
  {
    id: 'react-hooks',
    title: 'React Hooks Esenciales',
    description: 'Domina useState, useEffect y hooks personalizados en React',
    category: 'frontend',
    difficulty: 'Básico',
    estimatedTime: '25 min',
    content: {
      introduction: 'Los Hooks son funciones que permiten usar estado y otras características de React sin escribir una clase.',
      sections: [
        {
          title: 'useState',
          content: 'El hook más básico que permite añadir estado a componentes funcionales.',
          code: {
            language: 'javascript',
            snippet: `import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Has clickeado {count} veces</p>
      <button onClick={() => setCount(count + 1)}>
        Click aquí
      </button>
    </div>
  );
}`
          }
        },
        {
          title: 'useEffect',
          content: 'Permite realizar efectos secundarios en componentes funcionales, como peticiones HTTP o suscripciones.',
          code: {
            language: 'javascript',
            snippet: `import { useState, useEffect } from 'react';

function UsuarioInfo({ userId }) {
  const [usuario, setUsuario] = useState(null);
  
  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => setUsuario(data));
  }, [userId]); // Se ejecuta cuando userId cambia
  
  return <div>{usuario?.nombre}</div>;
}`
          }
        }
      ]
    }
  },
  {
    id: 'rest-api',
    title: 'Diseño de REST APIs',
    description: 'Principios y mejores prácticas para crear APIs RESTful escalables',
    category: 'backend',
    difficulty: 'Intermedio',
    estimatedTime: '30 min',
    content: {
      introduction: 'REST (Representational State Transfer) es un estilo de arquitectura para diseñar servicios web que usa HTTP como protocolo de comunicación.',
      sections: [
        {
          title: 'Métodos HTTP',
          content: 'Los métodos HTTP definen las acciones que se pueden realizar sobre los recursos.',
          code: {
            language: 'javascript',
            snippet: `// GET - Obtener recursos
app.get('/api/usuarios', (req, res) => {
  res.json(usuarios);
});

// POST - Crear recurso
app.post('/api/usuarios', (req, res) => {
  const nuevoUsuario = req.body;
  usuarios.push(nuevoUsuario);
  res.status(201).json(nuevoUsuario);
});

// PUT - Actualizar recurso completo
app.put('/api/usuarios/:id', (req, res) => {
  const { id } = req.params;
  usuarios[id] = req.body;
  res.json(usuarios[id]);
});

// DELETE - Eliminar recurso
app.delete('/api/usuarios/:id', (req, res) => {
  const { id } = req.params;
  usuarios.splice(id, 1);
  res.status(204).send();
});`
          }
        },
        {
          title: 'Estructura de URLs',
          content: 'Las URLs deben ser intuitivas y representar recursos de forma jerárquica.',
        }
      ]
    }
  },
  {
    id: 'docker-basics',
    title: 'Docker para Principiantes',
    description: 'Contenedoriza tus aplicaciones con Docker y Docker Compose',
    category: 'cloud',
    difficulty: 'Básico',
    estimatedTime: '35 min',
    content: {
      introduction: 'Docker es una plataforma que permite empaquetar aplicaciones en contenedores, asegurando que funcionen de manera consistente en cualquier entorno.',
      sections: [
        {
          title: 'Dockerfile',
          content: 'Un Dockerfile es un archivo de texto que contiene instrucciones para construir una imagen Docker.',
          code: {
            language: 'dockerfile',
            snippet: `FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]`
          }
        },
        {
          title: 'Docker Compose',
          content: 'Docker Compose permite definir y ejecutar aplicaciones multi-contenedor.',
          code: {
            language: 'yaml',
            snippet: `version: '3.8'

services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: secret
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:`
          }
        }
      ]
    }
  },
  {
    id: 'neural-networks',
    title: 'Redes Neuronales Básicas',
    description: 'Introducción a las redes neuronales y el deep learning',
    category: 'ia',
    difficulty: 'Avanzado',
    estimatedTime: '40 min',
    content: {
      introduction: 'Las redes neuronales son modelos computacionales inspirados en el cerebro humano, fundamentales para el aprendizaje profundo.',
      sections: [
        {
          title: 'Perceptrón simple',
          content: 'El perceptrón es la unidad básica de una red neuronal, que toma inputs y produce un output.',
          code: {
            language: 'python',
            snippet: `import numpy as np

class Perceptron:
    def __init__(self, input_size, lr=0.01):
        self.weights = np.random.randn(input_size)
        self.bias = np.random.randn()
        self.lr = lr
    
    def activate(self, x):
        return 1 if x >= 0 else 0
    
    def predict(self, inputs):
        summation = np.dot(inputs, self.weights) + self.bias
        return self.activate(summation)
    
    def train(self, inputs, target):
        prediction = self.predict(inputs)
        error = target - prediction
        self.weights += self.lr * error * inputs
        self.bias += self.lr * error`
          }
        },
        {
          title: 'Red neuronal con TensorFlow',
          content: 'Usar frameworks como TensorFlow simplifica la creación de redes más complejas.',
          code: {
            language: 'python',
            snippet: `import tensorflow as tf

model = tf.keras.Sequential([
    tf.keras.layers.Dense(128, activation='relu', input_shape=(784,)),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(64, activation='relu'),
    tf.keras.layers.Dense(10, activation='softmax')
])

model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

model.fit(x_train, y_train, epochs=5, batch_size=32)`
          }
        }
      ]
    }
  },
  {
    id: 'microservices',
    title: 'Arquitectura de Microservicios',
    description: 'Patrones y principios para diseñar sistemas distribuidos',
    category: 'arquitectura',
    difficulty: 'Avanzado',
    estimatedTime: '45 min',
    content: {
      introduction: 'La arquitectura de microservicios es un enfoque para desarrollar una aplicación como un conjunto de servicios pequeños e independientes.',
      sections: [
        {
          title: 'Principios clave',
          content: 'Los microservicios deben ser: independientes, desplegables por separado, organizados alrededor de capacidades de negocio y descentralizados.',
        },
        {
          title: 'Comunicación entre servicios',
          content: 'Los microservicios pueden comunicarse de forma síncrona (REST, gRPC) o asíncrona (mensajería con RabbitMQ, Kafka).',
          code: {
            language: 'javascript',
            snippet: `// Servicio de Usuarios (API Gateway)
app.get('/api/user-orders/:userId', async (req, res) => {
  try {
    // Llamada al servicio de usuarios
    const user = await axios.get(
      \`http://user-service/users/\${req.params.userId}\`
    );
    
    // Llamada al servicio de pedidos
    const orders = await axios.get(
      \`http://order-service/orders?userId=\${req.params.userId}\`
    );
    
    res.json({
      user: user.data,
      orders: orders.data
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});`
          }
        }
      ]
    }
  },
  {
    id: 'async-await',
    title: 'Async/Await en JavaScript',
    description: 'Manejo moderno de operaciones asíncronas en JavaScript',
    category: 'javascript',
    difficulty: 'Básico',
    estimatedTime: '12 min',
    content: {
      introduction: 'Async/await es una sintaxis que simplifica el trabajo con Promises, haciendo el código asíncrono más legible.',
      sections: [
        {
          title: 'Sintaxis básica',
          content: 'La palabra clave async declara una función asíncrona, y await pausa la ejecución hasta que una Promise se resuelva.',
          code: {
            language: 'javascript',
            snippet: `// Sin async/await (con Promises)
function obtenerUsuario(id) {
  return fetch(\`/api/users/\${id}\`)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      return data;
    });
}

// Con async/await
async function obtenerUsuario(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  const data = await response.json();
  console.log(data);
  return data;
}`
          }
        },
        {
          title: 'Manejo de errores',
          content: 'Usa try/catch para manejar errores en funciones async.',
          code: {
            language: 'javascript',
            snippet: `async function obtenerDatos() {
  try {
    const response = await fetch('/api/data');
    if (!response.ok) {
      throw new Error('Error en la petición');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}`
          }
        }
      ]
    }
  }
];

export function getTopicsByCategory(categoryId: string): Topic[] {
  return topics.filter(topic => topic.category === categoryId);
}

export function getTopicById(id: string): Topic | undefined {
  return topics.find(topic => topic.id === id);
}

export function searchTopics(query: string): Topic[] {
  const lowerQuery = query.toLowerCase();
  return topics.filter(
    topic =>
      topic.title.toLowerCase().includes(lowerQuery) ||
      topic.description.toLowerCase().includes(lowerQuery) ||
      topic.category.toLowerCase().includes(lowerQuery)
  );
}
