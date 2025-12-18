from rest_framework.viewsets import ModelViewSet
from .models import Task
from .serializers import TaskSerializer

class TaskViewSet(ModelViewSet):
    serializer_class = TaskSerializer
    queryset = Task.objects.all().order_by('-created_on')

    def get_queryset(self):
        search = self.request.query_params.get('search')
        if search:
            return Task.objects.filter(title__icontains=search)
        return super().get_queryset()
