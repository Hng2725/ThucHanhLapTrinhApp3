import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function HomeScreen() {
  const [inputText, setInputText] = useState('');
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={inputText}
        onChangeText={setInputText}
        placeholder="Nhập nội dung..."
      />
      <Text style={styles.message}>
        {inputText ? inputText : 'Chưa nhập nội dung'}
      </Text>
      
      <View style={styles.counterContainer}>
        <Text style={styles.counterText}>Số đếm: {count}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>Tăng số</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.todoContainer}>
        <Text style={styles.sectionTitle}>Danh sách công việc</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Nhập công việc mới"
            onSubmitEditing={() => {
              if (inputText.trim()) {
                if (editingTaskId) {
                  // Update việc
                  setTasks(tasks.map(task => 
                    task.id === editingTaskId 
                      ? { ...task, text: inputText } 
                      : task
                  ));
                  setEditingTaskId(null);
                } else {
                  // thêm  việc
                  setTasks([...tasks, { 
                    id: Date.now().toString(), 
                    text: inputText, 
                    completed: false 
                  }]);
                }
                setInputText('');
              }
            }}
          />
          <TouchableOpacity 
            style={[styles.button, { marginLeft: 10 }]}
            onPress={() => {
              if (inputText.trim()) {
                if (editingTaskId) {
                  // Update
                  setTasks(tasks.map(task => 
                    task.id === editingTaskId 
                      ? { ...task, text: inputText } 
                      : task
                  ));
                  setEditingTaskId(null);
                } else {
                  // thêm mới task
                  setTasks([...tasks, { 
                    id: Date.now().toString(), 
                    text: inputText, 
                    completed: false 
                  }]);
                }
                setInputText('');
              }
            }}
          >
            <Text style={styles.buttonText}>
              {editingTaskId ? 'Cập nhật' : 'Thêm'}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.taskList}>
          {tasks.map((task) => (
            <View key={task.id} style={styles.taskItem}>
              <TouchableOpacity 
                style={[styles.checkbox, task.completed && styles.checked]}
                onPress={() => {
                  setTasks(tasks.map(t => 
                    t.id === task.id 
                      ? { ...t, completed: !t.completed } 
                      : t
                  ));
                }}
              >
                {task.completed && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              <Text 
                style={[
                  styles.taskText, 
                  task.completed && styles.completedTask
                ]}
                onPress={() => {
                  setInputText(task.text);
                  setEditingTaskId(task.id);
                }}
              >
                {task.text}
              </Text>
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => {
                  setTasks(tasks.filter(t => t.id !== task.id));
                  if (editingTaskId === task.id) {
                    setEditingTaskId(null);
                    setInputText('');
                  }
                }}
              >
                <Text style={styles.deleteButtonText}>×</Text>
              </TouchableOpacity>
            </View>
          ))}
          {tasks.length === 0 && (
            <Text style={styles.emptyMessage}>Chưa có công việc nào</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
  },
  todoContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  message: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  counterContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  counterText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#467ec7ff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 80,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  taskList: {
    marginTop: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#467ec7ff',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checked: {
    backgroundColor: '#467ec7ff',
  },
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    padding: 8,
  },
  deleteButtonText: {
    fontSize: 20,
    color: '#ff4444',
    fontWeight: 'bold',
  },
  emptyMessage: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    fontStyle: 'italic',
  },
});
