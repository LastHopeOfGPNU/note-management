const { useState, useEffect } = React;

const API_BASE_URL = 'http://localhost:8001/api';

class NoteAPI {
    static async getNotes() {
        const response = await fetch(`${API_BASE_URL}/notes`);
        if (!response.ok) {
            throw new Error('获取笔记列表失败');
        }
        return await response.json();
    }

    static async getNote(id) {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`);
        if (!response.ok) {
            throw new Error('获取笔记失败');
        }
        return await response.json();
    }

    static async createNote(note) {
        const response = await fetch(`${API_BASE_URL}/notes`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error('创建笔记失败');
        }
        return await response.json();
    }

    static async updateNote(id, note) {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error('更新笔记失败');
        }
        return await response.json();
    }

    static async deleteNote(id) {
        const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error('删除笔记失败');
        }
        return true;
    }
}

const NoteForm = ({ note, onSubmit, onCancel, isEdit }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (note) {
            setTitle(note.title || '');
            setContent(note.content || '');
        }
    }, [note]);

    const validate = () => {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = '标题不能为空';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({ title: title.trim(), content: content.trim() });
        }
    };

    return React.createElement('div', { className: 'card' },
        React.createElement('div', { className: 'card-header bg-primary text-white' },
            React.createElement('h5', { className: 'card-title mb-0' },
                isEdit ? '编辑笔记' : '新建笔记'
            )
        ),
        React.createElement('div', { className: 'card-body' },
            React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { className: 'mb-3' },
                    React.createElement('label', { htmlFor: 'title', className: 'form-label' },
                        '标题 ',
                        React.createElement('span', { className: 'text-danger' }, '*')
                    ),
                    React.createElement('input', {
                        type: 'text',
                        className: `form-control ${errors.title ? 'is-invalid' : ''}`,
                        id: 'title',
                        value: title,
                        onChange: (e) => setTitle(e.target.value),
                        placeholder: '输入笔记标题'
                    }),
                    errors.title && React.createElement('div', { className: 'invalid-feedback' }, errors.title)
                ),
                React.createElement('div', { className: 'mb-4' },
                    React.createElement('label', { htmlFor: 'content', className: 'form-label' }, '内容'),
                    React.createElement('textarea', {
                        className: 'form-control',
                        id: 'content',
                        value: content,
                        onChange: (e) => setContent(e.target.value),
                        rows: 8,
                        placeholder: '输入笔记内容...'
                    })
                ),
                React.createElement('div', { className: 'd-flex justify-content-end gap-2' },
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-secondary',
                        onClick: onCancel
                    }, '取消'),
                    React.createElement('button', {
                        type: 'submit',
                        className: 'btn btn-primary'
                    }, isEdit ? '保存修改' : '创建笔记')
                )
            )
        )
    );
};

const NoteCard = ({ note, onEdit, onDelete, onView }) => {
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const truncateContent = (content, maxLength = 100) => {
        if (!content) return '';
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength) + '...';
    };

    return React.createElement('div', { className: 'card note-card mb-3' },
        React.createElement('div', { className: 'card-body' },
            React.createElement('h5', {
                className: 'card-title note-title text-primary',
                onClick: () => onView(note)
            }, note.title),
            React.createElement('p', { className: 'card-text note-content text-muted mb-2' },
                truncateContent(note.content)
            ),
            React.createElement('p', { className: 'card-text' },
                React.createElement('small', { className: 'text-muted' },
                    '创建时间: ', formatDate(note.created_at),
                    note.updated_at && React.createElement('span', { className: 'ms-3' },
                        '更新时间: ', formatDate(note.updated_at)
                    )
                )
            ),
            React.createElement('div', { className: 'action-buttons' },
                React.createElement('button', {
                    type: 'button',
                    className: 'btn btn-sm btn-outline-primary',
                    onClick: () => onView(note)
                }, '查看'),
                React.createElement('button', {
                    type: 'button',
                    className: 'btn btn-sm btn-outline-warning',
                    onClick: () => onEdit(note)
                }, '编辑'),
                React.createElement('button', {
                    type: 'button',
                    className: 'btn btn-sm btn-outline-danger',
                    onClick: () => onDelete(note)
                }, '删除')
            )
        )
    );
};

const NoteModal = ({ note, onClose, onEdit }) => {
    const modalRef = React.useRef(null);
    const modalInstance = React.useRef(null);

    React.useEffect(() => {
        if (note && window.bootstrap) {
            modalInstance.current = new window.bootstrap.Modal(modalRef.current);
            modalInstance.current.show();
        }

        return () => {
            if (modalInstance.current) {
                modalInstance.current.hide();
            }
        };
    }, [note]);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (!note) return null;

    return React.createElement('div', {
        ref: modalRef,
        className: 'modal fade',
        tabIndex: '-1',
        'aria-hidden': 'true',
        onHidden: onClose
    },
        React.createElement('div', { className: 'modal-dialog modal-lg' },
            React.createElement('div', { className: 'modal-content' },
                React.createElement('div', { className: 'modal-header' },
                    React.createElement('h5', { className: 'modal-title' }, note.title),
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn-close',
                        'data-bs-dismiss': 'modal',
                        'aria-label': '关闭'
                    })
                ),
                React.createElement('div', { className: 'modal-body' },
                    React.createElement('div', { className: 'mb-3' },
                        React.createElement('h6', { className: 'text-muted mb-2' }, '创建时间:'),
                        React.createElement('p', null, formatDate(note.created_at))
                    ),
                    note.updated_at && React.createElement('div', { className: 'mb-3' },
                        React.createElement('h6', { className: 'text-muted mb-2' }, '更新时间:'),
                        React.createElement('p', null, formatDate(note.updated_at))
                    ),
                    React.createElement('div', { className: 'mb-3' },
                        React.createElement('h6', { className: 'text-muted mb-2' }, '内容:'),
                        React.createElement('div', { className: 'note-content p-3 bg-light rounded' },
                            note.content || '暂无内容'
                        )
                    )
                ),
                React.createElement('div', { className: 'modal-footer' },
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-secondary',
                        'data-bs-dismiss': 'modal'
                    }, '关闭'),
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-primary',
                        onClick: () => {
                            if (modalInstance.current) {
                                modalInstance.current.hide();
                            }
                            onEdit(note);
                        }
                    }, '编辑笔记')
                )
            )
        )
    );
};

const DeleteConfirmModal = ({ note, onConfirm, onCancel }) => {
    const modalRef = React.useRef(null);
    const modalInstance = React.useRef(null);

    React.useEffect(() => {
        if (note && window.bootstrap) {
            modalInstance.current = new window.bootstrap.Modal(modalRef.current);
            modalInstance.current.show();
        }

        return () => {
            if (modalInstance.current) {
                modalInstance.current.hide();
            }
        };
    }, [note]);

    const handleConfirm = () => {
        if (modalInstance.current) {
            modalInstance.current.hide();
        }
        onConfirm();
    };

    if (!note) return null;

    return React.createElement('div', {
        ref: modalRef,
        className: 'modal fade',
        tabIndex: '-1',
        'aria-hidden': 'true',
        onHidden: onCancel
    },
        React.createElement('div', { className: 'modal-dialog' },
            React.createElement('div', { className: 'modal-content' },
                React.createElement('div', { className: 'modal-header bg-danger text-white' },
                    React.createElement('h5', { className: 'modal-title' }, '确认删除'),
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn-close btn-close-white',
                        'data-bs-dismiss': 'modal',
                        'aria-label': '关闭'
                    })
                ),
                React.createElement('div', { className: 'modal-body' },
                    React.createElement('p', { className: 'mb-0' },
                        '确定要删除笔记 ',
                        React.createElement('strong', null, `"${note.title}"`),
                        ' 吗？'
                    ),
                    React.createElement('p', { className: 'text-muted mt-2 mb-0' }, '此操作无法撤销。')
                ),
                React.createElement('div', { className: 'modal-footer' },
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-secondary',
                        'data-bs-dismiss': 'modal'
                    }, '取消'),
                    React.createElement('button', {
                        type: 'button',
                        className: 'btn btn-danger',
                        onClick: handleConfirm
                    }, '确认删除')
                )
            )
        )
    );
};

const App = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [editingNote, setEditingNote] = useState(null);
    const [viewingNote, setViewingNote] = useState(null);
    const [deletingNote, setDeletingNote] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    const fetchNotes = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await NoteAPI.getNotes();
            setNotes(data);
        } catch (err) {
            setError(err.message || '获取笔记列表失败');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotes();
    }, []);

    const showSuccess = (message) => {
        setSuccessMessage(message);
        setTimeout(() => {
            setSuccessMessage(null);
        }, 3000);
    };

    const handleCreateNote = () => {
        setEditingNote(null);
        setShowForm(true);
    };

    const handleEditNote = (note) => {
        setEditingNote(note);
        setShowForm(true);
        setViewingNote(null);
    };

    const handleViewNote = (note) => {
        setViewingNote(note);
    };

    const handleDeleteClick = (note) => {
        setDeletingNote(note);
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingNote(null);
    };

    const handleSubmitForm = async (noteData) => {
        try {
            if (editingNote) {
                await NoteAPI.updateNote(editingNote.id, noteData);
                showSuccess('笔记更新成功！');
            } else {
                await NoteAPI.createNote(noteData);
                showSuccess('笔记创建成功！');
            }
            setShowForm(false);
            setEditingNote(null);
            fetchNotes();
        } catch (err) {
            setError(err.message || '操作失败');
        }
    };

    const handleConfirmDelete = async () => {
        if (!deletingNote) return;
        
        try {
            await NoteAPI.deleteNote(deletingNote.id);
            setDeletingNote(null);
            showSuccess('笔记删除成功！');
            fetchNotes();
        } catch (err) {
            setError(err.message || '删除失败');
        }
    };

    const handleCancelDelete = () => {
        setDeletingNote(null);
    };

    const handleCloseModal = () => {
        setViewingNote(null);
    };

    return React.createElement('div', { className: 'container mt-4' },
        React.createElement('header', { className: 'mb-4' },
            React.createElement('div', { className: 'd-flex justify-content-between align-items-center' },
                React.createElement('h1', { className: 'display-5' }, '📝 笔记管理系统'),
                React.createElement('button', {
                    type: 'button',
                    className: 'btn btn-primary btn-lg',
                    onClick: handleCreateNote
                }, '+ 新建笔记')
            ),
            React.createElement('hr', null)
        ),

        successMessage && React.createElement('div', { className: 'alert alert-success alert-dismissible fade show', role: 'alert' },
            successMessage,
            React.createElement('button', {
                type: 'button',
                className: 'btn-close',
                onClick: () => setSuccessMessage(null)
            })
        ),

        error && React.createElement('div', { className: 'alert alert-danger alert-dismissible fade show', role: 'alert' },
            error,
            React.createElement('button', {
                type: 'button',
                className: 'btn-close',
                onClick: () => setError(null)
            })
        ),

        React.createElement('main', null,
            showForm ?
                React.createElement(NoteForm, {
                    note: editingNote,
                    onSubmit: handleSubmitForm,
                    onCancel: handleCancelForm,
                    isEdit: !!editingNote
                }) :
                React.createElement(React.Fragment, null,
                    loading ?
                        React.createElement('div', { className: 'text-center py-5' },
                            React.createElement('div', { className: 'spinner-border text-primary', role: 'status' },
                                React.createElement('span', { className: 'visually-hidden' }, '加载中...')
                            ),
                            React.createElement('p', { className: 'mt-3 text-muted' }, '加载笔记列表...')
                        ) :
                        notes.length === 0 ?
                            React.createElement('div', { className: 'text-center py-5' },
                                React.createElement('h3', { className: 'text-muted' }, '暂无笔记'),
                                React.createElement('p', { className: 'text-muted mt-2' }, '点击"新建笔记"按钮创建你的第一篇笔记')
                            ) :
                            React.createElement('div', { className: 'row' },
                                notes.map((note) =>
                                    React.createElement('div', { key: note.id, className: 'col-md-6 col-lg-4' },
                                        React.createElement(NoteCard, {
                                            note: note,
                                            onEdit: handleEditNote,
                                            onDelete: handleDeleteClick,
                                            onView: handleViewNote
                                        })
                                    )
                                )
                            )
                )
        ),

        React.createElement(NoteModal, {
            note: viewingNote,
            onClose: handleCloseModal,
            onEdit: handleEditNote
        }),

        React.createElement(DeleteConfirmModal, {
            note: deletingNote,
            onConfirm: handleConfirmDelete,
            onCancel: handleCancelDelete
        })
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App, null));
