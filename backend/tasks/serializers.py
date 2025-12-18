from rest_framework import serializers
from .models import Task

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = [
            'id',
            'title',
            'description',
            'due_date',
            'status',
            'remarks',
            'created_by',
            'updated_by',
            'created_on',
            'updated_on',
        ]
        read_only_fields = ['created_on', 'updated_on']
